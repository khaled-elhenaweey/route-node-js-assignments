const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = 3000;
const filePath = path.join(__dirname, "users.json");

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // POST /user
  if (method === "POST" && url === "/user") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const newUserData = JSON.parse(body);
      const fileContent = fs.readFileSync(filePath, "utf8");
      const users = JSON.parse(fileContent);

      // Check duplicate email
      for (const id in users) {
        if (users[id].email === newUserData.email) {
          res.writeHead(409, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({ message: "Email already exists." }));
        }
      }

      // Generate next ID
      let lastId = 0;
      for (const id in users) {
        if (Number(id) > lastId) {
          lastId = Number(id);
        }
      }
      const nextId = lastId + 1;

      // Save new user to file
      users[nextId] = {
        id: nextId,
        name: newUserData.name,
        age: newUserData.age,
        email: newUserData.email,
      };

      fs.writeFileSync(filePath, JSON.stringify(users, null, 2), "utf8");

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "User added successfully." }));
    });

    return;
  }

  // GET /user
  if (method === "GET" && url === "/user") {
    const fileContent = fs.readFileSync(filePath, "utf8");
    const users = JSON.parse(fileContent);

    const allUsers = [];
    for (const id in users) {
      allUsers.push(users[id]);
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(allUsers));
  }

  // Routes with user ID
  if (url.startsWith("/user/")) {
    const id = url.split("/")[2];
    const fileContent = fs.readFileSync(filePath, "utf8");
    const users = JSON.parse(fileContent);

    // PATCH /user/:id
    if (method === "PATCH") {
      if (!users[id]) {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "User ID not found." }));
      }

      let body = "";
      req.on("data", (chunk) => {
        body += chunk;
      });

      req.on("end", () => {
        const updates = JSON.parse(body);

        if (updates.name !== undefined) users[id].name = updates.name;
        if (updates.age !== undefined) users[id].age = updates.age;
        if (updates.email !== undefined) users[id].email = updates.email;

        fs.writeFileSync(filePath, JSON.stringify(users, null, 2), "utf8");

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "User age updated successfully." }));
      });

      return;
    }

    // DELETE /user/:id
    if (method === "DELETE") {
      if (!users[id]) {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "User ID not found." }));
      }

      delete users[id];
      fs.writeFileSync(filePath, JSON.stringify(users, null, 2), "utf8");

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "User deleted successfully." }));
      return;
    }

    // GET /user/:id
    if (method === "GET") {
      if (!users[id]) {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "User not found." }));
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify(users[id]));
    }
  }

  // for notfound routes
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Route not found." }));
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
