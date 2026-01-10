export const transformComment = (dbComment) => ({
	id: dbComment.id,
	postId: dbComment.postId,
	authorId: dbComment.author_id,
	publishedAt: dbComment.published_at,
	content: dbComment.content,
});
