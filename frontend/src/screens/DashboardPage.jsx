import React, { useState, useEffect, useCallback } from 'react';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newItem, setNewItem] = useState({ name: '', description: '', price: '0.00' });
  const [userRestaurant, setUserRestaurant] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const restaurantResponse = await manifest.from('Restaurant').find({ include: ['owner'] });
      setRestaurants(restaurantResponse.data);

      const orderResponse = await manifest.from('Order').find({ filter: { customerId: user.id }, include: ['restaurant'] });
      setOrders(orderResponse.data);

      if (user.role === 'owner') {
        const myRestaurantResponse = await manifest.from('Restaurant').find({ filter: { ownerId: user.id }, limit: 1 });
        if (myRestaurantResponse.data.length > 0) {
          const myRestaurant = myRestaurantResponse.data[0];
          setUserRestaurant(myRestaurant);
          const menuResponse = await manifest.from('MenuItem').find({ filter: { restaurantId: myRestaurant.id } });
          setMenuItems(menuResponse.data);
        }
      }

      setError('');
    } catch (err) {
      console.error('Failed to fetch data:', err);
      setError('Could not load dashboard data. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [manifest, user.id, user.role]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreateItem = async (e) => {
    e.preventDefault();
    if (!userRestaurant) return;
    try {
      const createdItem = await manifest.from('MenuItem').create({ ...newItem, price: parseFloat(newItem.price), restaurantId: userRestaurant.id });
      setMenuItems(prev => [...prev, createdItem]);
      setNewItem({ name: '', description: '', price: '0.00' });
    } catch (err) {
      console.error('Failed to create menu item:', err);
      alert('Failed to create item. Ensure all fields are correct.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">FoodieFind</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Welcome, <span className="font-semibold">{user.name}</span>!</span>
            <a href="/admin" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors">Admin</a>
            <button onClick={onLogout} className="px-3 py-1.5 text-sm font-medium text-white bg-red-500 rounded-md hover:bg-red-600 transition-colors">Logout</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && <div className="bg-red-100 text-red-700 p-4 rounded-md mb-6">{error}</div>}
        {loading ? <p>Loading dashboard...</p> : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {user.role === 'owner' && userRestaurant && (
                <div className="bg-white p-6 rounded-lg shadow">
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">Manage Your Restaurant: {userRestaurant.name}</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-lg mb-3">Your Menu Items</h3>
                      <ul className="space-y-2 max-h-60 overflow-y-auto pr-2">
                        {menuItems.map(item => <li key={item.id} className="p-2 border rounded-md flex justify-between items-center"><span>{item.name}</span><span className="font-mono text-green-600">${item.price}</span></li>)}
                        {menuItems.length === 0 && <p className="text-gray-500 text-sm">No menu items yet.</p>}
                      </ul>
                    </div>
                    <form onSubmit={handleCreateItem} className="space-y-3 bg-gray-50 p-4 rounded-md">
                      <h3 className="font-semibold text-lg">Add New Item</h3>
                      <input type="text" placeholder="Item Name" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} className="w-full p-2 border rounded-md" required />
                      <textarea placeholder="Description" value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} className="w-full p-2 border rounded-md" rows="2"></textarea>
                      <input type="number" placeholder="Price" value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})} className="w-full p-2 border rounded-md" step="0.01" min="0" required />
                      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 font-semibold">Add Item</button>
                    </form>
                  </div>
                </div>
              )}

              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">All Restaurants</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {restaurants.map(r => (
                    <div key={r.id} className="border rounded-lg overflow-hidden">
                      <img src={r.bannerImage?.urls?.thumbnail || 'https://via.placeholder.com/400x200'} alt={r.name} className="w-full h-32 object-cover" />
                      <div className="p-4">
                        <h3 className="font-bold">{r.name}</h3>
                        <p className="text-sm text-gray-600">{r.description}</p>
                        <p className="text-xs text-gray-500 mt-2">Owner: {r.owner?.name || 'N/A'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Your Recent Orders</h2>
              <ul className="space-y-3">
                {orders.map(order => (
                  <li key={order.id} className="p-3 border rounded-md">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">{order.restaurant?.name}</span>
                      <span className="font-mono text-green-700">${order.totalAmount}</span>
                    </div>
                    <p className={`text-sm mt-1 capitalize font-medium ${order.status === 'delivered' ? 'text-green-500' : 'text-yellow-500'}`}>{order.status}</p>
                  </li>
                ))}
                {orders.length === 0 && <p className="text-gray-500 text-sm">You haven't placed any orders yet.</p>}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
