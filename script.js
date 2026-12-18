async function task1() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("Задача 1 выполнена");
}

async function task2() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("Задача 2 выполнена");
}

async function task3() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("Задача 3 выполнена");
}

async function getPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();
  posts.forEach((post) => console.log(post.title));
}

async function getExchangeRates() {
  const response = await fetch(
    "https://belarusbank.by/api/kursExchange?city=Минск",
  );
  const rates = await response.json();
  console.log(rates);
}

async function main() {
  await task1();
  await task2();
  await task3();
  await getPosts();
  await getExchangeRates();
}

main();
