import axios from 'axios';

const instance = axios.create({
  withCredentials: true,
});
instance.defaults.headers.post['Content-Type'] = 'application/json';
instance.defaults.headers['Accept'] = 'application/json';
instance.defaults.timeout = 60000;

instance.interceptors.request.use(
  function (config) {
    if (typeof window !== 'undefined') {
      try {
        const storedData = localStorage.getItem('persist:userInfo');
        if (storedData) {
          const parsed = JSON.parse(storedData);
          if (parsed?.token) {
            const accessToken = JSON.parse(parsed.token);
            if (accessToken) {
              config.headers.Authorization = accessToken;
            }
          }
        }
      } catch {
        // Ignore malformed storage entries
      }
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

export { instance };
