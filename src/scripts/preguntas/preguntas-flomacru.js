
function toggleAnswer(button) {
  const answer = button.nextElementSibling;
  const icon = button.querySelector('.icon');

  answer.classList.toggle('hidden');

  if (!answer.classList.contains('hidden')) {
    icon.classList.add('rotate-45');
  } else {
    icon.classList.remove('rotate-45');
  }
}