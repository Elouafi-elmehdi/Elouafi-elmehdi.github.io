$(document).ready(function() {
    // effet scroll navbar
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // defilement fluide pour les liens
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = this.hash;
        if (target) {
            $('html, body').animate({
                scrollTop: $(target).offset().top - 80 // Offset for navbar
            }, 300, 'swing');
        }
    });

    // gestion du menu mobile
    $('#mobile-menu').on('click', function() {
        $('#nav-links').toggleClass('active');
        $(this).find('i').toggleClass('fa-bars fa-times');
    });

    // fermer le menu mobile lors du clic sur un lien
    $('.nav-links a').on('click', function() {
        $('#nav-links').removeClass('active');
        $('#mobile-menu').find('i').removeClass('fa-times').addClass('fa-bars');
    });

    // animation des barres de competences
    function animateSkills() {
        $('.progress-fill').each(function() {
            var elementPos = $(this).offset().top;
            var topOfWindow = $(window).scrollTop();
            var windowHeight = $(window).height();
            
            if (elementPos < topOfWindow + windowHeight - 50) {
                var width = $(this).data('width');
                $(this).css('width', width);
            }
        });
    }
    
    // appel initial et au scroll
    animateSkills();
    $(window).scroll(animateSkills);

    // animations d'apparition au scroll
    function reveal() {
        var windowHeight = $(window).height();
        var elementVisible = 100;
        
        $('.reveal').each(function() {
            var elementTop = $(this).offset().top;
            var topOfWindow = $(window).scrollTop();
            
            if (elementTop < topOfWindow + windowHeight - elementVisible) {
                $(this).addClass('active');
            }
        });
    }
    
    $(window).scroll(reveal);
    // timeout pour laisser react charger
    setTimeout(reveal, 100);

    // gestion de l'accordeon (parcours)
    $('.accordion-header').on('click', function() {
        var $item = $(this).parent('.accordion-item');
        var $content = $(this).next('.accordion-content');
        
        // fermer les autres onglets
        $('.accordion-item').not($item).removeClass('active');
        $('.accordion-content').not($content).slideUp(300);
        
        // ouvrir ou fermer l'element clique
        $item.toggleClass('active');
        $content.slideToggle(300);
    });

    // validation du formulaire (avec delegation car c'est un composant react)
    $(document).on('submit', '#contact-form', function(e) {
        e.preventDefault();
        
        var isValid = true;
        var name = $('#name').val().trim();
        var email = $('#email').val().trim();
        var message = $('#message').val().trim();
        
        // reinitialiser les erreurs
        $('.error-text').remove();
        $('.form-control').css('border-color', '');
        $('#form-feedback').hide().removeClass('success error');
        
        // verif nom
        if (name === '') {
            $('#name').after('<span class="error-text">Le nom est requis.</span>');
            $('#name').css('border-color', 'var(--danger)');
            isValid = false;
        }
        
        // verif mail
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            $('#email').after('<span class="error-text">L\'email est requis.</span>');
            $('#email').css('border-color', 'var(--danger)');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            $('#email').after('<span class="error-text">Format d\'email invalide.</span>');
            $('#email').css('border-color', 'var(--danger)');
            isValid = false;
        }
        
        // verif message
        if (message === '') {
            $('#message').after('<span class="error-text">Le message est requis.</span>');
            $('#message').css('border-color', 'var(--danger)');
            isValid = false;
        }
        
        // si tout est bon
        if (isValid) {
            // simuler l'envoi
            $('#form-feedback')
                .text('Message envoyé avec succès !')
                .addClass('success')
                .fadeIn();
                
            // vider les champs
            this.reset();
            
            // cacher le msg apres 3s
            setTimeout(function() {
                $('#form-feedback').fadeOut();
            }, 3000);
        } else {
            $('#form-feedback')
                .text('Veuillez corriger les erreurs ci-dessus.')
                .addClass('error')
                .fadeIn();
        }
    });
});
