import Image from "next/image";
import Link from "next/link";
import { Post } from "@/app/types/post";

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <article className="border border-cyan-500 p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
      <div className="relative w-full h-48">
        <Image
          src={post.imageUrl}
          alt={`Capa do post: ${post.title}`}
          fill
          style={{ objectFit: "cover" }}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span
          className={`absolute bottom-0 right-0 px-4 py-1.5 text-xs font-semibold text-white bg-cyan-500`}
          aria-label={`Categoria: ${post.category.name}`}
        >
          {post.category.name}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-base font-semibold text-gray-800 mb-2">
          {post.title}
        </h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-3 leading-snug">
          {post.content}
        </p>
        <Link
          href={`/posts/id/${post.id}`}
          className="text-cyan-500 text-sm hover:text-cyan-700 font-medium border-b border-blue-600/0 hover:border-blue-600 transition"
          aria-label={`Ler o artigo completo: ${post.title}`} // Acessibilidade: Contexto
        >
          Ler mais
        </Link>
      </div>
    </article>
  );
};

export default PostCard;
