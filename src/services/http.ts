import axios from "axios";

export const http = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
	timeout: 10000,
	headers: {
		"Content-Type": "application/json; charset=UTF-8",
	},
});

http.interceptors.response.use(
	(reponse) => reponse,
	(error) => {
		const message =
			error.response?.data?.message ??
			error.message ??
			"Error de la red al momento de conectar al API";
		return Promise.reject(new Error(message));
	},
);
