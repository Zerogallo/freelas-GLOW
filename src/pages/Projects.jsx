import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Despigmentação de sobrancelhas",
      description: "Remoção de micropigmentação a laser e química, para despigmentar as sobrancelhas de forma saudáveis e segura. Protocolo personalizados com resultados garantidos.",
      image: "/src/assets/images/despiquentação de sobrancelhas.png",
    },
    {
      id: 2,
      title: "Remoção de tatuagem",
      description: "Tecnologia avançada para remover sua tatuagem com segurança e técnica.",
      image: "/src/assets/images/remoção de tatuagem.png",
    },
    {
      id: 3,
      title: "Micropigmentação de sobrancelhas",
      description: "Técnicas que elevam sua autoestima, trazendo naturalidade, destaque e harmonia ao olhar.",
      image: "/src/assets/images/micropiguentação de sobrancelhas.png",
    },
    {
      id: 4,
      title: "Revitalização labial",
      description: "Uma técnica de pigmentação suave que realça a cor natural dos lábios, corrige pequenas assimetrias e devolve o aspecto saudável e delicado nós lábios",
      image: "/src/assets/images/revitalização labial.png",
    },
    {
      id: 5,
      title: "Designer e reconstrução de sobrancelhas",
      description: "Fort Brow é um protocolo avançado de reconstrução de sobrancelhas criados para recuperar fios, fortalece a estrutura da sobrancelha e devolve volume onde existe falha ou fragilidade.",
      image: "/src/assets/images/desiquere rconstrução de sobrancelhas.png",
    },
    {
      id: 6,
      title: "Clareamento íntimo",
      description: "Protocolo seguros para uniformizar e iluminar a pele das regiões escurecidas, como axila, virilha ou manchas.",
      image: "/src/assets/images/clareamento intima.png",
    },
    {
      id: 7,
      title: "Depilação laser",
      description: "Conforto, eficiência e resultados duradouros.",
      image: "/src/assets/images/depilação laser.png",
    },
    {
      id: 8,
      title: "Facial",
      description: "Limpeza facial protocolo de rejuvenescimento.",
      image: "/src/assets/images/facial.png",
    },
    {
      id: 9,
      title: "Brow lamination",
      description: "Realinha e disciplina os fios das sobrancelhas, deixando os mais alinhados, preenchidos e com aparência de sobrancelha mais cheia e definida.",
      image: "/src/assets/images/brow caminatian.png",
    }
  ];

  return (
    <div className="projects-page">
      <div className="container">
        <div className="page-header">
          <h1>Protocolos da Clínica</h1>
          <p>Confira alguns dos meus trabalhos na clínica</p>
        </div>
        
        {/* Carrossel com Swiper */}
        <div className="projects-carousel">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              // Quando a tela for >= 640px
              640: {
                slidesPerView: 2,
              },
              // Quando a tela for >= 1024px
              1024: {
                slidesPerView: 3,
              },
            }}
            loop={true}
            className="mySwiper"
          >
            {projects.map(project => (
              <SwiperSlide key={project.id}>
                <ProjectCard {...project} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default Projects;
