import { Post, ApiResponse } from "@/app/types/post";
import PostCard from "@/app/components/PostCard";
import Pagination from "@/app/components/Pagination";
import ContactSection from "@/app/components/ContactSection";
import Header from "@/app/components/Header";
import Image from "next/image";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

async function getPosts(page: string | number = 1): Promise<ApiResponse> {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL não está definida.");
  }

  const url = `${API_BASE_URL}/api/posts?page=${page}&limit=6`;

  const res = await fetch(url, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Falha ao buscar postagens da API: ${url}`);
  }

  return res.json() as Promise<ApiResponse>;
}

interface HomePageProps {
  searchParams: {
    page?: string;
    [key: string]: string | string[] | undefined;
  };
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const currentPage = parseInt(searchParams.page || "1");
  const { posts, pagination } = await getPosts(currentPage);

  return (
    <div className="container mx-auto">
      <Header />
      <section
        className="text-center pt-8 pb-16 max-w-4xl mx-auto px-4"
        aria-labelledby="intro-heading"
      >
        <div className="mx-auto w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-white shadow-md">
          <Image
            src="/elipse.png"
            alt="Foto de perfil de Fernanda Mascheti"
            width={224}
            height={224}
            priority
          />
        </div>
        <p className="text-cyan-500 mb-2 font-bold text-sm">
          Olá, meu nome é Fernanda_
        </p>
        <h1
          id="intro-heading"
          className="text-5xl font-extrabold text-gray-800 font-chakra mb-4 tracking-tight"
        >
          Eu ensino{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-500">
            Programação
          </span>
        </h1>
        <p className="mx-auto text-[#6E859F] text-lg max-w-2xl leading-relaxed">
          Sou Engenheira de Computação e Professora. Ensino pensamento
          computacional para estudantes do Ensino Fundamental e Médio. Ensino
          sobre pensamento computacional, Python, C# e JavaScript. Veja os
          projetos que já desenvolvi!
        </p>
        <div className="relative mt-25 mb-40">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-px bg-gray-200"></div>
            <div className="w-16 h-16 border border-gray-200 transform rotate-45 absolute bg-white"></div>
          </div>
        </div>
      </section>
      <section id="posts" className="py-8" aria-labelledby="posts-heading">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:space-x-6 w-full md:w-auto">
              <h2
                id="posts-heading"
                className="text-2xl font-bold text-gray-800 mb-4 md:mb-0"
              >
                Minhas postagens
              </h2>
              <div className="relative">
                <input
                  type="search"
                  placeholder="Buscar..."
                  aria-label="Campo de busca de postagens"
                  className="w-full md:w-60 p-2 border border-cyan-500 rounded-sm focus:ring-2 focus:ring-blue-500"
                />
                <Image
                  src={"/search.svg"}
                  alt={"search"}
                  style={{ objectFit: "cover" }}
                  height={7}
                  width={20}
                  className="absolute right-0 top-0 mt-2 mr-3 text-gray-500 hover:text-blue-600"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <span className="text-gray-600 font-semibold text-sm">
                Categorias:
              </span>
              <button className="px-3 py-1 text-sm rounded-sm bg-cyan-500 text-white transition">
                IA
              </button>
              <button className="px-3 py-1 text-sm rounded-sm bg-cyan-500 text-white transition">
                Back-end
              </button>
              <button className="px-3 py-1 text-sm rounded-sm bg-cyan-500 text-white transition">
                Front-end
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: Post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <div className="mt-12">
            <Pagination
              totalPages={pagination.totalPages}
              currentPage={currentPage}
            />
          </div>
        </div>
      </section>
      <ContactSection />
    </div>
  );
}
