import axios from "axios";

/**
 * TASK 5.1 - One axios instance for the whole app.
 * withCredentials: true is the single non-negotiable line - without it the
 * browser will neither send nor store the auth cookie.
 */
const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true
  // TODO (Task 5.1): withCredentials: true
});

/**
 * TASK 7.4 (BONUS) - handle every 401 in one place instead of in 40 components.
 * Never import the store here (circular import) - register a handler instead.
 * Exclude /auth/me: a 401 there is the normal "not logged in" answer.
 */
let onUnauthorised = () => { };
export const setUnauthorisedHandler = (fn) => {
  onUnauthorised = fn;
};
// api.interceptors.response.use((response) => {
//   response, (error) => {
//     const status = error.response?.status;
//     const url = error.config?.url ?? '';
//     const isAuthRoute=url.includes('/login')||url.includes('register');
//     if (status === 401 && !isAuthRoute) {
//       if(typeof onUnauthorised==='function'){
//         onUnauthorised();

//       }
     
//     }
//     return Promise.reject(error);
//   }
// })
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url ?? "";
    if (status === 401 && !url.includes("/auth/me")) onUnauthorised();
    return Promise.reject(error); // always re-reject
  }
);
// TODO (Task 7.4): api.interceptors.response.use(...) and always re-reject the error

export default api;
