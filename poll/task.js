const pollTitle = document.getElementById('poll__title');
const pollAnswers = document.getElementById('poll__answers');

const xhr = new XMLHttpRequest();
xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/poll');
xhr.responseType = 'json';
xhr.send();

xhr.onload = function () {
  const poll = xhr.response;

  pollTitle.textContent = poll.data.title;

  pollAnswers.innerHTML = '';

  poll.data.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.className = 'poll__answer';
    button.textContent = answer;

    button.addEventListener('click', () => {
      alert('Спасибо, ваш голос засчитан!');

      sendVote(poll.id, index);
    });

    pollAnswers.appendChild(button);
  });
};

function sendVote(pollId, answerIndex) {
  const xhr = new XMLHttpRequest();
  xhr.open('POST', 'https://students.netoservices.ru/nestjs-backend/poll');
  xhr.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
  xhr.responseType = 'json';

  xhr.send(`vote=${pollId}&answer=${answerIndex}`);

  xhr.onload = function () {
    showResults(xhr.response.stat);
  };
}

function showResults(stat) {
  pollAnswers.innerHTML = '';

  const totalVotes = stat.reduce((sum, item) => sum + item.votes, 0);

  stat.forEach(item => {
    const percent = ((item.votes / totalVotes) * 100).toFixed(1);

    const result = document.createElement('div');
    result.textContent = `${item.answer}: ${percent}%`;

    pollAnswers.appendChild(result);
  });
}
