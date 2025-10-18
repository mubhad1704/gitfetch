function searchUser() {
  const username = document.getElementById("user").value.trim();
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "";

  if (!username) {
    alert("Please enter a username!");
    return;
  }

  const apiURL = `https://api.github.com/users/${username}`;
  
  const response = new XMLHttpRequest();

  response.open("GET", apiURL);
  response.send();

  response.onreadystatechange = () => {
    if (response.readyState === 4) {
      if (response.status === 200) {
        const user = JSON.parse(response.responseText);
        displayData(user);
      } 
      else if (response.status === 404) {
        resultDiv.innerHTML = `<p class="text-red-500 font-semibold">User not found</p>`;
      } else {
        resultDiv.innerHTML = `<p class="text-red-500 font-semibold">Something went wrong! </p>`;
      }
    }
  };
}

function displayData(user) {
  const resultDiv = document.getElementById("result");

  resultDiv.innerHTML = `
    <div class="flex flex-col items-center gap-3 mt-5">
      <img src="${user.avatar_url}" alt="Avatar" class="w-24 h-24 rounded-full border-2 border-gray-300">
      <h2 class="text-xl font-semibold">${user.name || "No Name Available"}</h2>
      <p class="text-white">${user.bio || "No bio provided."}</p>
      <div class="flex justify-center gap-6 mt-3 text-sm">
        <p class="text-white">Followers: <span class="font-medium text-red-100 text-xl">${user.followers}</span></p>
        <p class="text-white">Public repository: <span class="font-medium text-red-100 text-xl">${user.public_repos}</span></p>
      </div>
    </div>
  `;
}
