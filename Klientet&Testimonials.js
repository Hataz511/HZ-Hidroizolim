 
  
    const form = document.getElementById('testimonialForm');
    const list = document.getElementById('testimonialList');

    form.addEventListener('submit', function(e){
      e.preventDefault();

      const name = document.getElementById('name').value;
      const comment = document.getElementById('comment').value;
      const rating = document.querySelector('input[name="rating"]:checked')?.value || 0;

      const card = document.createElement('div');
      card.classList.add('testimonial-card');

      let stars = '';
      for(let i=0;i<rating;i++){ stars += '★'; }
      for(let i=rating;i<5;i++){ stars += '☆'; }

      card.innerHTML = `<strong>${name}</strong><p>${comment}</p><p class="stars">${stars}</p>`;

      list.prepend(card);
      form.reset();
    });
  