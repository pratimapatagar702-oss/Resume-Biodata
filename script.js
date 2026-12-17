
function showMessage() {
    alert("Thank you for visiting my portfolio!");
}

$(document).ready(function() {

    // Change heading colour on click
    $("h2").click(function() {
        $(this).css("color", "#b17c35");
    });

    // Fade in content sections
    $(".container").hide().fadeIn(1000);

    // Display a message when clicking a skill
    $(".skills span").click(function() {
        alert("You selected: " + $(this).text());
    });

});
