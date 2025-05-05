document.addEventListener("DOMContentLoaded", () => {
    fetch("./data/feedbacks.json")
      .then(res => {
        if (!res.ok) throw new Error("HTTP error " + res.status);
        return res.json();
      })
      .then(json => {
        console.log("Feedbacks carregados:", json.data);
  
        const container = document.querySelector(".testimonials-carousel");
        json.data.forEach(item => {
          const slide = document.createElement("div");
          slide.classList.add("testimonial-slide");
          slide.innerHTML = `
            <blockquote>${item.message}</blockquote>
            <div class="testimonial-author">
              <img src="${item.image_url}" alt="${item.full_name}">
              <div class="name">${item.full_name}</div>
              <div class="profession">${item.profession}</div>
            </div>`;
          container.append(slide);
        });
  
        // Inicializa o Slick só depois dos slides existirem
        $('.testimonials-carousel').slick({
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          arrows: true,
          centerMode: false,
          centerPadding: '0',
          prevArrow: '<button class="slick-prev">←</button>',
          nextArrow: '<button class="slick-next">→</button>',
          adaptiveHeight: false
        });
      })
      .catch(err => console.error("Erro ao carregar feedbacks:", err));
  });
  