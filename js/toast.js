document.addEventListener("DOMContentLoaded", function () {
        var form = document.getElementById("contact-form");
        var toast = document.getElementById("toast");
        if (form) {
          form.addEventListener("submit", function (e) {
            e.preventDefault();
            toast.style.display = "block";
            setTimeout(function () {
              toast.style.display = "none";
              form.reset();
            }, 1800);
          });
        }
      });