import { create } from 'zustand';
import { getUsers, searchUsers } from '@/services/api';

const useUserStore = create((set) => ({
  users: [],      
  total: 0,        
  loading: false,  

 
  fetchUsers: async (limit, skip) => {
    set({ loading: true });
    try {
      const data = await getUsers(limit, skip);
      set({ 
        users: data.users, 
        total: data.total, 
        loading: false 
      });
    } catch (error) {
      console.error("Users fetch error:", error);
      set({ loading: false });
    }
  },

 
  searchUsersList: async (query) => {
    set({ loading: true });
    try {
      const data = await searchUsers(query);
      set({ 
        users: data.users, 
        total: data.total, 
        loading: false 
      });
    } catch (error) {
      console.error("Search error:", error);
      set({ loading: false });
    }
  }
}));

export default useUserStore;