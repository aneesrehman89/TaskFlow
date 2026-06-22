import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import API from '../api/axios';
import { useAuthStore } from '../store/authStore';

const getLocalProfile = () => {
  const profile = localStorage.getItem('User_Profile');
  return profile ? JSON.parse(profile) : { name: "Anees", email: "miaan.anees@gmail.com" }
}
const setLocalProfile = (profile) => {
  localStorage.setItem('User_Profile', JSON.stringify(profile));
}

// GET /users/me — load profile
export const useGetProfile = () => {
  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      // const { data } = await API.get('/tasks');
      await new Promise(resolve => setTimeout(resolve, 300))
      return getLocalProfile();
    }
  });
}

// PUT /users/me — save full profile
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const updateUser = useAuthStore((state) => state.updateUser)

  return useMutation({
    mutationFn: async (data) => {
      await new Promise(resolve => setTimeout(resolve, 300))
      const currentProfile = getLocalProfile();

      const updatedProfile = {
        ...currentProfile,
        name: data.name,
        email: currentProfile.email || data.email,
        updatedAt: new Date().toISOString()
      }

      setLocalProfile(updatedProfile);
      return updatedProfile;
    },

    onSuccess: (updatedProfile) => {
      if (updateUser) updateUser(updatedProfile);
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    }
  })
}

// POST /users/me/avatar — upload photo (multipart/form-data)
export const useUploadAvatar = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (file) => {
      await new Promise(resolve => setTimeout(resolve, 300))

      const fakeAvatarUrl = URL.createObjectURL(file);

    const currentProfile = getLocalProfile();

      const updatedProfile = {
        ...currentProfile,
        avatarUrl: fakeAvatarUrl
      }
      localStorage.setItem('User_Profile', JSON.stringify(updatedProfile))
      localStorage.setItem('user', JSON.stringify(updatedProfile));   // Sync with Auth Store
      return updatedProfile;
    },
    onSuccess: (updatedProfile) => {
      useAuthStore.getState().updateUser(updatedProfile);
      queryClient.invalidateQueries({queryKey: ['profile']});
    }
  })
}