// /js/scripts.js
$(function() {
  // NAV hover small effect (kept)
  $('.nav-menu a').hover(
    function(){ $(this).stop().animate({ opacity: 0.7 }, 150); },
    function(){ $(this).stop().animate({ opacity: 1 }, 150); }
  );

  /* ====== HOME simple animations on load ====== */
  $('.home-text').css({ opacity: 0, top: '20px' }).animate({ opacity: 1, top: 0 }, 700);
  $('.home-img img').hide().fadeIn(900);

  /* ====== SUPPORT: form validation + password strength ====== */
  if ($('#contactForm').length) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    $('#passwordInput').on('input', function() {
      const v = $(this).val();
      let strength = 'Weak';
      let cls = 'text-danger';
      if (v.length >= 8 && /[A-Z]/.test(v) && /[0-9]/.test(v)) { strength = 'Strong'; cls = 'text-success'; }
      else if (v.length >= 6) { strength = 'Medium'; cls = 'text-warning'; }
      $('#passwordStrength').text('Strength: ' + strength).removeClass('text-danger text-warning text-success').addClass(cls);
    });

    $('#contactForm').on('submit', function (e) {
  e.preventDefault();
  const name = $('#nameInput').val().trim();
  const email = $('#emailInput').val().trim();
  const message = $('#messageInput').val().trim();
  const password = $('#passwordInput').val();
  const confirm = $('#passwordConfirm').val();

  // Simple validation email through the RegEx
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let valid = true;

  if (!name) {
    $('#nameInput').addClass('is-invalid');
    valid = false;
  } else $('#nameInput').removeClass('is-invalid');

  if (!emailPattern.test(email)) {
    $('#emailInput').addClass('is-invalid');
    valid = false;
  } else $('#emailInput').removeClass('is-invalid');

  if (!message) {
    $('#messageInput').addClass('is-invalid');
    valid = false;
  } else $('#messageInput').removeClass('is-invalid');

  if (password !== confirm || !password) {
    $('#passwordConfirm').addClass('is-invalid');
    valid = false;
  } else $('#passwordConfirm').removeClass('is-invalid');

  if (valid) {
    $('#formMessage').html(
      `<div class="alert alert-success mt-4">Hello, <b>${name}</b>! Your message has been sent successfully.</div>`
    );
    this.reset();
  }
});

  }

  /* ====== BIO gallery: filtering + lightbox with navigation ====== */
  if ($('.bio-card').length) {
    $('.filter-btn').on('click', function() {
      const cat = $(this).data('filter');
      $('.filter-btn').removeClass('active');
      $(this).addClass('active');
      if (cat === 'all') { $('.bio-card').fadeIn(250); } else { $('.bio-card').hide(); $('.bio-card[data-category="'+cat+'"]').fadeIn(250); }
    });

    // build array of images for lightbox navigation
    function buildImgList() {
      return $('.bio-card img').map(function(){ return $(this).attr('src'); }).get();
    }

    $('body').on('click', '.bio-card img', function() {
      const imgs = buildImgList();
      let src = $(this).attr('src');
      let idx = imgs.indexOf(src);
      const $overlay = $('<div class="lightbox-overlay" role="dialog" aria-modal="true"></div>');
      const $img = $('<img src="'+src+'" alt="">');
      const $prev = $('<button class="btn btn-light" style="position:absolute; left:10px; top:50%;">◀</button>');
      const $next = $('<button class="btn btn-light" style="position:absolute; right:10px; top:50%;">▶</button>');
      $overlay.append($img).append($prev).append($next);
      $('body').append($overlay);
      $overlay.hide().fadeIn(250);

      function showIndex(i) {
        if (i < 0) i = imgs.length - 1;
        if (i >= imgs.length) i = 0;
        idx = i;
        $img.fadeOut(150, function(){ $img.attr('src', imgs[idx]).fadeIn(180); });
      }

      $prev.on('click', function(e){ e.stopPropagation(); showIndex(idx-1); });
      $next.on('click', function(e){ e.stopPropagation(); showIndex(idx+1); });
      $overlay.on('click', function(){ $overlay.fadeOut(200, function(){ $overlay.remove(); }); });
    });
  }

  /* ====== FILMS: realtime search for grid + CRUD table ====== */
  if ($('#filmSearch').length) {
    $('#filmSearch').on('input', function() {
      const q = $(this).val().toLowerCase();
      // filter grid cards
      $('#filmsGrid .film-card').each(function(){
        const t = $(this).data('title')?.toLowerCase() || $(this).find('.film-title').text().toLowerCase();
        if (t.indexOf(q) !== -1) $(this).fadeIn(120); else $(this).fadeOut(120);
      });
      // filter table rows
      $('#moviesTable tbody tr').each(function(){
        const rowText = $(this).text().toLowerCase();
        $(this).toggle(rowText.indexOf(q) !== -1);
      });
    });
  }

  // Movies data (initial)
  let movies = [
    {title: 'Gentlemen Prefer Blondes', year: 1953, category: 'Musical'},
    {title: 'The Seven Year Itch', year: 1955, category: 'Comedy'},
    {title: 'Some Like It Hot', year: 1959, category: 'Comedy'}
  ];

  function renderMoviesTable() {
    const $tbody = $('#moviesTable tbody').empty();
    movies.forEach(function(m, idx){
      const $tr = $('<tr>').append(
        $('<td>').text(m.title),
        $('<td>').text(m.year),
        $('<td>').text(m.category),
        $('<td>').html(
          '<button class="btn btn-sm btn-primary action-btn edit-btn" data-index="'+idx+'">Edit</button>' +
          '<button class="btn btn-sm btn-danger action-btn delete-btn" data-index="'+idx+'">Delete</button>'
        )
      );
      $tbody.append($tr.hide().slideDown(200));
    });
  }

  renderMoviesTable();

  // open Add modal
  const movieModal = new bootstrap.Modal(document.getElementById('movieModal'));
  $('#openAddModal').on('click', function(){ $('#movieModalLabel').text('Add Film'); $('#movieForm')[0].reset(); $('#movieIndex').val(''); movieModal.show(); });

  // save movie
  $('#movieForm').on('submit', function(e){
    e.preventDefault();
    const idx = $('#movieIndex').val();
    const obj = {
      title: $('#movieTitle').val().trim(),
      year: parseInt($('#movieYear').val(), 10),
      category: $('#movieCategory').val().trim() || '—'
    };
    if (!obj.title || isNaN(obj.year)) {
      alert('Please provide valid title and year.');
      return;
    }
    if (idx === '') { movies.push(obj); } else { movies[parseInt(idx,10)] = obj; }
    movieModal.hide();
    renderMoviesTable();
  });

  // edit
  $('#moviesTable').on('click', '.edit-btn', function(){
    const idx = $(this).data('index');
    const m = movies[idx];
    $('#movieIndex').val(idx);
    $('#movieTitle').val(m.title);
    $('#movieYear').val(m.year);
    $('#movieCategory').val(m.category);
    $('#movieModalLabel').text('Edit Film');
    movieModal.show();
  });

  // delete
  $('#moviesTable').on('click', '.delete-btn', function(){
    const idx = $(this).data('index');
    if (!confirm('Delete this entry?')) return;
    // animation
    $('#moviesTable tbody tr').eq(idx).fadeOut(300, function(){ movies.splice(idx,1); renderMoviesTable(); });
  });

  /* add small hover scale for film cards */
  $('.film-card').hover(
    function() { $(this).css('transform','scale(1.03)'); },
    function() { $(this).css('transform','scale(1)'); }
  );
});
