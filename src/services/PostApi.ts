import type { Post } from "@/types/post";
import { http } from "./http";

export async function getPost(): Promise<Post[]> {
	const { data } = await http.get("/posts", {
		params: { _limit: 10 },
	});

	return data;
}
