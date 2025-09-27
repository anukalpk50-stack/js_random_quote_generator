  const quote = document.getElementById("quote");
  const author = document.getElementById("author");
  const btn = document.getElementById("btn");
  const url = "https://dummyjson.com/quotes/random";
  btn.addEventListener("click", getQuote); //* for output of quotes
  //* for button color change over enter and leave of mouse cursor
  btn.addEventListener('mouseenter', function() {
      btn.style.backgroundColor = 'green';
      btn.style.color = 'yellow';

  });
  btn.addEventListener('mouseleave', function() {
      btn.style.backgroundColor = 'blue';
      btn.style.color = 'white';
  });
  //* for fetch api and give output
  function getQuote() {
      fetch(url)

      .then(function(quote) {
              return quote.json();
          })
          .then(function(data) {
              quote.innerText = data.quote;
              author.innerText = data.author;
          })
          .catch(function(error) {
              console.log(error);
          });
  }