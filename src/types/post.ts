export interface Post {
	userId: number;
	id: number;
	title: string;
	body: string;
}

export interface CreatePostDto {
	userId: number;
	title: string;
	body: string;
}
