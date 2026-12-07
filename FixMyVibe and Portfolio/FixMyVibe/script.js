(() => {
  const quoteGroups = {
    "calm": [
      "When I dance, I dance; when I sleep, I sleep. — Michel de Montaigne",
      "And I shall have some peace there, for peace comes dropping slow, dropping from the veils of the morning to where the cricket sings. — W. B. Yeats",
      "Only that day dawns to which we are awake. — Henry David Thoreau",
      "Breathing in, I calm my body. Breathing out, I smile. — Thich Nhat Hanh",
      "No need to hurry. No need to sparkle. No need to be anybody but oneself. — Virginia Woolf",
      "Zen is not some kind of excitement, but concentration on our usual everyday routine. — Shunryu Suzuki",
      "I never found the companion that was so companionable as solitude. — Henry David Thoreau",
      "We suffer more often in imagination than in reality. — Seneca",
      "Walk as if you are kissing the Earth with your feet. — Thich Nhat Hanh",
      "Some things are in our control and others not. — Epictetus",
      "Forever is composed of Nows — Emily Dickinson",
      "For a time I rest in the grace of the world, and am free. — Wendell Berry",
      "I loafe and invite my soul — Walt Whitman",
      "A thing of beauty is a joy for ever — John Keats",
      "Life has loveliness to sell, all beautiful and splendid things — Sara Teasdale",
      "Hold infinity in the palm of your hand and eternity in an hour. — William Blake"
    ],
    "motivation": [
      "Be as careful at the end as at the beginning, and nothing will fail. — Laozi",
      "Reading maketh a full man; conference a ready man; and writing an exact man. — Francis Bacon",
      "But all things excellent are as difficult as they are rare. — Baruch Spinoza",
      "All life is an experiment. The more experiments you make the better. — Ralph Waldo Emerson",
      "The journey of a thousand li commenced with a single step. — Laozi",
      "The important thing is not to stop questioning. Curiosity has its own reason for existence. — Albert Einstein",
      "We are what we repeatedly do. Excellence, then, is not an act, but a habit. — Will Durant",
      "No great thing is created suddenly, any more than a bunch of grapes or a fig. — Epictetus",
      "Do your work, and you shall reinforce yourself. — Ralph Waldo Emerson",
      "For the things we have to learn before we can do them, we learn by doing them — Aristotle",
      "O snail, climb Mt. Fuji, but slowly, slowly! — Kobayashi Issa",
      "We must have perseverance and above all confidence in ourselves. — Marie Curie",
      "Still achieving, still pursuing, learn to labor and to wait. — Henry Wadsworth Longfellow",
      "What I cannot create, I do not understand. — Richard Feynman",
      "If you have built castles in the air, your work need not be lost; that is where they should be. Now put the foundations under them. — Henry David Thoreau",
      "To know how to criticize is good, but to know how to create is better. — Henri Poincaré"
    ],
    "perspective": [
      "When we see men of a contrary character, we should turn inwards and examine ourselves. — Confucius",
      "For one swallow does not make a summer, nor does one day; and so too one day, or a short time, does not make a man blessed and happy. — Aristotle",
      "When friendship is settled, you must trust; before friendship is formed, you must pass judgment. — Seneca",
      "My experience is what I agree to attend to. — William James",
      "In the beginner’s mind there are many possibilities, but in the expert’s there are few. — Shunryu Suzuki",
      "The good life is one inspired by love and guided by knowledge. — Bertrand Russell",
      "Without music life would be a mistake. — Friedrich Nietzsche",
      "Philosophy is perfectly right in saying that life must be understood backward. But then one forgets the other clause—that it must be lived forward. — Søren Kierkegaard",
      "To study the Buddha Way is to study the self. — Dōgen",
      "It is not length of life, but depth of life. — Ralph Waldo Emerson",
      "The first principle is that you must not fool yourself—and you are the easiest person to fool. — Richard Feynman",
      "I am a part of all that I have met — Alfred, Lord Tennyson",
      "Getting and spending, we lay waste our powers — William Wordsworth",
      "Everything has two handles: one which you can use to carry, the other which you cannot. — Epictetus",
      "A fair result can be obtained only by fully stating and balancing the facts and arguments on both sides of each question — Charles Darwin",
      "There are two ways of spreading light; to be the candle or the mirror that reflects it. — Edith Wharton"
    ],
    "resilience": [
      "For sometimes it is an act of bravery even to live. — Seneca",
      "Difficulties are things that show what men are. — Epictetus",
      "I know of no more encouraging fact than the unquestionable ability of man to elevate his life by a conscious endeavor. — Henry David Thoreau",
      "Not everything that is faced can be changed; but nothing can be changed until it is faced. — James Baldwin",
      "I’m not afraid of storms, for I’m learning how to sail my ship. — Louisa May Alcott",
      "Courage is resistance to fear, mastery of fear—not absence of fear. — Mark Twain",
      "I never can be argued into hopelessness. — Helen Keller",
      "We are all in the gutter, but some of us are looking at the stars. — Oscar Wilde",
      "Those who master others have force; those who master themselves have strength. — Laozi",
      "Failure after long perseverance is much grander than never to have a striving good enough to be called a failure. — George Eliot",
      "My head is bloody, but unbowed. — William Ernest Henley",
      "Hope is the thing with feathers that perches in the soul — Emily Dickinson",
      "Try again. Fail again. Fail better. — Samuel Beckett",
      "Does the road wind up-hill all the way? Yes, to the very end. — Christina Rossetti",
      "If you can meet with Triumph and Disaster and treat those two impostors just the same — Rudyard Kipling",
      "I’ll walk where my own nature would be leading — Emily Brontë"
    ],
    "self-kindness": [
      "We have all a better guide in ourselves, if we would attend to it, than any other person can be. — Jane Austen",
      "My business, my art, is to live my life. — Michel de Montaigne",
      "If you would improve, be content to be thought foolish and dull with regard to externals. — Epictetus",
      "I exist as I am, that is enough — Walt Whitman",
      "The more solitary, the more friendless, the more unsustained I am, the more I will respect myself. — Charlotte Brontë",
      "Be patient toward all that is unsolved in your heart and try to love the questions themselves. — Rainer Maria Rilke",
      "You do not have to be good. — Mary Oliver",
      "Know your own happiness. You want nothing but patience—or give it a more fascinating name, call it hope. — Jane Austen",
      "The mind must be given relaxation; it will arise better and keener after resting. — Seneca",
      "The greatest thing in the world is to know how to belong to oneself. — Michel de Montaigne",
      "What progress have I made? I am beginning to be my own friend. — Hecato of Rhodes",
      "Beyond a wholesome discipline, be gentle with yourself. — Max Ehrmann",
      "To be beautiful means to be yourself. You don’t need to be accepted by others. You need to accept yourself. — Thich Nhat Hanh",
      "You will love again the stranger who was your self. — Derek Walcott",
      "I am large, I contain multitudes. — Walt Whitman",
      "The curious paradox is that when I accept myself as I am, then I change. — Carl Rogers"
    ]
  };

  const quotes = Object.entries(quoteGroups).flatMap(([category, lines]) =>
    lines.map((line) => ({ line, category }))
  );

  const quoteElement = document.getElementById("q");
  const categorySelect = document.getElementById("category-select");
  const nextButton = document.getElementById("next-quote");
  const pauseButton = document.getElementById("pause-quote");
  const INTERVAL_MS = 60_000;

  let order = [];
  let position = 0;
  let timerId = null;
  let isPaused = false;

  function rebuildOrder() {
    const selectedCategory = categorySelect.value;

    const matchingIndexes = quotes
      .map((quote, index) => ({ quote, index }))
      .filter(({ quote }) =>
        selectedCategory === "all" ||
        quote.category === selectedCategory
      )
      .map(({ index }) => index);

    order = shuffle(matchingIndexes);
    position = 0;
  }

  function split(line) {
    const separator = " — ";
    const separatorPosition = line.lastIndexOf(separator);

    if (separatorPosition <= 0) {
      return [line.trim(), ""];
    }

    return [
      line.slice(0, separatorPosition).trim(),
      line.slice(separatorPosition + separator.length).trim()
    ];
  }

  function render() {
    if (position >= order.length) {
      order = shuffle(order);
      position = 0;
    }

    const quote = quotes[order[position]];
    const [text, author] = split(quote.line);
    position++;

    quoteElement.style.opacity = 0;

    setTimeout(() => {
      quoteElement.innerHTML = "";

      const quoteText = document.createElement("div");
      quoteText.textContent = text;
      quoteElement.appendChild(quoteText);

      if (author) {
        const quoteAuthor = document.createElement("div");
        quoteAuthor.className = "by";
        quoteAuthor.textContent = "— " + author;
        quoteElement.appendChild(quoteAuthor);
      }

      quoteElement.style.opacity = 1;
    }, 420);
  }

  function shuffle(array) {
    const shuffledArray = array.slice();

    for (let index = shuffledArray.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));

      [shuffledArray[index], shuffledArray[randomIndex]] = [
        shuffledArray[randomIndex],
        shuffledArray[index]
      ];
    }

    return shuffledArray;
  }

  function startTimer() {
    clearInterval(timerId);
    timerId = setInterval(render, INTERVAL_MS);
  }

  function stopTimer() {
    clearInterval(timerId);
    timerId = null;
  }

  categorySelect.addEventListener("change", () => {
    rebuildOrder();
    render();

    if (!isPaused) {
      startTimer();
    }
  });

  nextButton.addEventListener("click", () => {
    render();

    if (!isPaused) {
      startTimer();
    }
  });

  pauseButton.addEventListener("click", () => {
    isPaused = !isPaused;

    if (isPaused) {
      stopTimer();
      pauseButton.textContent = "Resume";
    } else {
      startTimer();
      pauseButton.textContent = "Pause";
    }

    pauseButton.setAttribute("aria-pressed", String(isPaused));
  });

  // Support direct links from the Categories page without changing existing controls.
  const requestedCategory = new URLSearchParams(window.location.search).get("category");
  if (requestedCategory && Array.from(categorySelect.options).some(option => option.value === requestedCategory)) {
    categorySelect.value = requestedCategory;
  }

  rebuildOrder();
  render();
  startTimer();
})();