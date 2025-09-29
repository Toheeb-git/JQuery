 $(document).ready(function () {
  $("#todo-form").on("submit", function (e) {
    e.preventDefault();

    const task = $("#todo-input").val().trim();
    if (task === "") return;

    const $li = $("<li></li>");
    const $span = $("<span></span>").text(task);
    const $deleteBtn = $("<button></button>")
      .text("X")
      .addClass("delete-btn");

    $span.on("click", function () {
      $li.toggleClass("completed");
    });

    $deleteBtn.on("click", function () {
      $li.remove();
    });

    $li.append($span, $deleteBtn);
    $("#todo-list").append($li);

    $("#todo-input").val("");
  });
});
