

$(document).ready(function(){

  $("#fadeBtn").on("click", function(){
    $(".img-grid img").fadeToggle(500);
  });
  $("#shuffleBtn").on("click", function(){
    var imgs = $(".img-grid").children();
    for(var i = imgs.length; i >= 0; i--){
      $(".img-grid").append(imgs.splice(Math.floor(Math.random()*imgs.length), 1)[0]);
    }
    $(".img-grid").children().hide().fadeIn(600);
  });

  $(".click-img").on("click", function(){
    $(this).animate({width: 'toggle'}, 400).animate({width: 'toggle'}, 400);
  });


  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var valid = true;
      ['name','email','message'].forEach(function(id){
        var el = document.getElementById(id);
        if(!el.value.trim()){
          el.classList.add('is-invalid');
          valid = false;
        } else {
          el.classList.remove('is-invalid');
        }
      });

      var email = document.getElementById('email');
      var re = /^\S+@\S+\.\S+$/;
      if(email.value && !re.test(email.value)){
        email.classList.add('is-invalid'); valid = false;
      }
      if(valid){

        var conf = $('<div class="modal fade" tabindex="-1"><div class="modal-dialog"><div class="modal-content"><div class="modal-header"><h5 class="modal-title">Message sent</h5><button class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body"><p>Thank you! Your message was validated locally (demo).</p></div></div></div></div>');
        $("body").append(conf);
        var bs = new bootstrap.Modal(conf[0]);
        bs.show();
        conf.on('hidden.bs.modal', function(){ conf.remove(); });
        form.reset();
      }
    });
  }
});
