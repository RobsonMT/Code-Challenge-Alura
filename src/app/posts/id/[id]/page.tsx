import PostCard from "@/app/components/PostCard";
import ContactSection from "@/app/components/ContactSection";
import TagPill from "@/app/components/TagPill";
import Header from "@/app/components/Header";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Post } from "@/app/types/post";
import { Metadata } from "next";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

async function getPostById(id: string): Promise<Post> {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL não está definida.");
  }

  const url = `${API_BASE_URL}/api/posts/id/${id}`;

  const res = await fetch(url, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    if (res.status === 404) {
      notFound();
    }
    throw new Error(`Falha ao buscar o post: ${id}`);
  }

  const data = await res.json();
  return data.post as Post;
}

async function getRelatedPosts(category: string): Promise<Post[]> {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL não está definida.");
  }

  const url = `${API_BASE_URL}/api/posts/category/${category}?limit=3`;

  const res = await fetch(url, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) return [];

  const data = await res.json();
  return data.posts.slice(0, 3) as Post[];
}

export async function generateMetadata(props: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  try {
    const { id } = await props.params;
    const post = await getPostById(id);

    return {
      title: post.title + " | Fernanda Mascheti",
      description: post.content,
      keywords: post.tags.join(", ") + ", " + post.category,
      openGraph: {
        title: post.title,
        description: post.content,
        images: [{ url: post.imageUrl, width: 1200, height: 630 }],
      },
      alternates: {
        canonical: `/posts/category/${post.category.slug}`,
      },
    };
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    // Retorna metadados padrão em caso de erro na busca
    return {
      title: "Página não encontrada | Fernanda Mascheti",
    };
  }
}

export default async function PostDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const post = await getPostById(id);
  const relatedPosts = await getRelatedPosts(post.category.slug);

  return (
    <div className="container mx-auto">
      <Header />
      <article
        className="max-w-6xl mx-auto py-16 px-4"
        aria-labelledby="post-title"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h1
              id="post-title"
              className="text-4xl font-extrabold text-gray-800 mb-6 leading-tight"
            >
              {post.title}
            </h1>
            <div className="mb-4">
              <p className="text-sm font-semibold text-gray-600 mb-1">
                Categoria:
              </p>
              <span
                className={`inline-block px-3 py-1 text-sm font-medium rounded-md text-white bg-cyan-500`}
                aria-label={`Categoria: ${post.category.slug}`}
              >
                {post.category.name}
              </span>
            </div>
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-600 mb-1">Tags:</p>
              <div role="list" aria-label="Tags do post">
                {post.tags.map((i) => (
                  <TagPill key={i.slug} slug={i.slug} name={i.name} />
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="relative w-full h-80 lg:h-96 overflow-hidden shadow-lg">
              <Image
                src={post.imageUrl}
                alt={`Imagem principal do projeto: ${post.title}`}
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
                fill
              />
            </div>
          </div>
        </div>
        <div className="mt-12 max-w-6xl mx-auto text-gray-500 text-lg">
          {post.content}
        </div>
        <section className="mt-10 pt-10" aria-labelledby="related-heading">
          <h2
            id="related-heading"
            className="text-2xl font-bold text-gray-800 mb-8"
          >
            Postagens relacionadas
          </h2>
          {relatedPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <PostCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          ) : (
            <p className="text-gray-500">
              Nenhuma postagem relacionada encontrada.
            </p>
          )}
        </section>
      </article>
      <ContactSection />
    </div>
  );
}
