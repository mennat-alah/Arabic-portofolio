
function showAlert(message) {
  $("#alertPlaceholder").html(`
    <div role="alert" class="rounded-xl border border-red-500 bg-red-500/10 p-4 text-red-400">${message}</div>
  `);
}

// Checks the form and shows a success or error message on click.
export function initSendConnectionData() {
  $("#contactBtn").on("click", function () {
    const data = {
      name: $("#first_name").val().trim(),
      email: $("#email").val().trim(),
      phone: $("#phone").val().trim(),
      project: $("#projectType").val() || "", // "" if nothing chosen
      salary: $("#salary").val() || "",
      message: $("#message").val().trim(), // was #messageInput
    };

    const filled = data.name && data.email && data.phone && data.message && data.salary != "" && data.project != "";

    // checkValidity() also checks the email and phone format
    if (!filled || !this.form.checkValidity()) {
      showAlert("Please fill all fields correctly to contact us");
      return;
    }

    $("#alertPlaceholder").empty();
    console.log(data);
    $(".ContactSuccess").fadeIn(500).delay(2000).fadeOut(500);
  });
}