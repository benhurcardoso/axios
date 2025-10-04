// 1 - instalação
console.log(axios);

// 2 - primeira requisição
const getData = async () => {
  try {
    const response = await postsFetch.get(
      "/users",
      //   4 - definindo headers
      {
        headers: {
          "Content-type": "application/json",
          custom: "hearder",
        },
      }
    );

    console.log(response);

    return response.data;
  } catch (error) {
    console.error(error);
  }
};

getData();

// 3 - exibindo os dados na tela
const contaienr = document.querySelector("#user-container");

const printData = async () => {
  const data = await getData();

  console.log(data);

  data.forEach((user) => {
    const div = document.createElement("div");

    const nameElement = document.createElement("h2");

    nameElement.textContent = user.name;

    div.appendChild(nameElement);

    const emailElement = document.createElement("p");

    emailElement.textContent = user.email;

    div.appendChild(emailElement);

    contaienr.appendChild(div);
  });
};

printData();

// 5 - post
const form = document.querySelector("#post-form");
const titleInput = document.querySelector("#title");
const bodyInput = document.querySelector("#body");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  postsFetch.post("/posts", {
    title: titleInput.value,
    body: bodyInput.value,
    userId: 1,
  });
});
