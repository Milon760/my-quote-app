let quotes = [];
let currentIndex = 0;

const quoteTextEn = document.getElementById('quoteTextEn');
const quoteTextBn = document.getElementById('quoteTextBn');
const quoteAuthor = document.getElementById('quoteAuthor');
const quoteCount = document.getElementById('quoteCount');
const prevBtn = document.querySelector('.prevBtn');
const nextBtn = document.querySelector('.nextBtn');
const goBtn = document.getElementById('goBtn');
const numberInput = document.getElementById('quoteNumberInput');
const copyBtn = document.getElementById('copyBtn');
const tweetBtn = document.getElementById('tweetBtn');

function showQuote(index) {
  const q = quotes[index];
  quoteTextEn.textContent = `"${q.en}"`;
  quoteTextBn.textContent = `"${q.bn}"`;
  quoteAuthor.textContent = '— ' + (q.author || 'Unknown');
  quoteCount.textContent = `Quote ${index + 1} of ${quotes.length}`;
  numberInput.value = index + 1;
}

async function loadQuotes() {
  try {
    const res = await fetch('quotes.json');
    quotes = await res.json();
    currentIndex = 0;
    showQuote(currentIndex);
    numberInput.max = quotes.length;
  } catch (error) {
    console.error('Error loading quotes:', error);
  }
}

nextBtn.addEventListener('click', () => {
  if (currentIndex < quotes.length - 1) {
    currentIndex++;
    showQuote(currentIndex);
  }
});

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    showQuote(currentIndex);
  }
});

goBtn.addEventListener('click', () => {
  const num = parseInt(numberInput.value);
  if (num >= 1 && num <= quotes.length) {
    currentIndex = num - 1;
    showQuote(currentIndex);
  } else {
    alert(`Please enter a number between 1 and ${quotes.length}`);
  }
});

copyBtn.addEventListener('click', async () => {
  const textToCopy = `${quoteTextEn.textContent} ${quoteTextBn.textContent} ${quoteAuthor.textContent}`;
  try {
    await navigator.clipboard.writeText(textToCopy);
    copyBtn.textContent = 'Copy Success ✓';
    setTimeout(() => copyBtn.textContent = 'Copy', 1200);
  } catch {
    copyBtn.textContent = 'Copy failed';
    setTimeout(() => copyBtn.textContent = 'Copy', 1200);
  }
});

tweetBtn.addEventListener('click', () => {
  const tweet = encodeURIComponent(`${quoteTextEn.textContent} ${quoteTextBn.textContent} ${quoteAuthor.textContent}`);
  const url = `https://twitter.com/intent/tweet?text=${tweet}`;
  window.open(url, '_blank');
});

document.addEventListener('keydown', e => {
  if (e.code === 'Space') {
    e.preventDefault();
    if (currentIndex < quotes.length - 1) {
      currentIndex++;
      showQuote(currentIndex);
    }
  }
});

loadQuotes();

