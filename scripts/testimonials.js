document.addEventListener("DOMContentLoaded", () => {
  const spinner = document.getElementById("testimonials-spinner");
  if (spinner) spinner.classList.remove("hidden");

  fetch("./data/feedbacks.json")
    .then(res => {
      if (!res.ok) throw new Error("HTTP error " + res.status);
      return res.json();
    })
    .then(json => {
      const container = document.querySelector(".testimonials-carousel");
      json.data.forEach(item => {
         const slide = document.createElement("div");
        slide.classList.add("testimonial-slide");
        slide.innerHTML = `
          <blockquote>${item.message}</blockquote>
          <div class="testimonial-author">
            <div class="name">${item.full_name}</div>
            <div class="profession">${item.profession}</div>
            <img src="${item.image_url}" alt="${item.full_name}">
          </div>`;
        container.append(slide);
      });

      $('.testimonials-carousel').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        arrows: true,
        centerMode: false,
        centerPadding: '0px',
        adaptiveHeight: false,
        prevArrow: '<button type="button" class="testimonial-arrow testimonial-prev">←</button>',
        nextArrow: '<button type="button" class="testimonial-arrow testimonial-next">→</button>',
      });
    })
    .catch(err => console.error("Erro ao carregar feedbacks:", err))
    .finally(() => {
      if (spinner) spinner.classList.add("hidden");
    });
});
