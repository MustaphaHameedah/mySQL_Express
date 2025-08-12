const express = require("express");
const app = express();
app.use(express.json());
const PORT = 3000;
const database = require("mysql2");
const fs = require("fs");
const { findPackageJSON } = require("module");
const { error } = require("console");

const writefilefunc = (data) => {
  fs.writeFile(path, JSON.stringify(data), (err, data) => {
    if (err) {
      console.log(err.message);
    } else {
      console.log(data);
    }
  });
};
const sql = database.createConnection({
  host: "localhost",
  database: "classdatabase",
  user: "root",
  password: "root",
});
sql.connect((err) => {
  if (err) {
    console.log("Unable to connect to database", err.message);
  } else {
    console.log("Database connected");
  }
});

app.post("/createStudent", (req, res) => {
  try {
    const query = `Insert into classdatabase.studentTable(fullName, email, address, stack)values(?,?,?,?)
     `;
    //DESTRUCTURING
    const { fullName, email, address, stack } = req.body;

    console.log(req.body);

    sql.query(query, [fullName, email, address, stack], (error) => {
      if (error) {
        return res.status(400).json({
          message: "Error",
          error: error.message,
        });
        S;
      } else {
        return res.status(200).json({
          message: "New user created",
        });
      }
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
});

app.get("/readStudent", (req, res) => {
  try {
    const query = `SELECT * FROM classdatabase.studentTable `;
    sql.query(query, (err, result) => {
      if (err) {
        return res.status(404).json({
          message: "Error",
          error: err.message,
        });
      } else {
        return res.status(200).json({
          message: "students retrieved",
          data: result,
        });
      }
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: error.message,
    });
  }
});

app.get("/readStudent/:id", (req, res) => {
  try {
    const { id } = req.params;

    const query = `SELECT * FROM classdatabase.studentTable WHERE id = ${id}`;
    sql.query(query, (err, result) => {
      if (err) {
        return res.status(400).json({
          message: "Error",
          error: err.message,
        });
      } else {
        return res.status(200).json({
          message: "student retrieved successfully",
          data: result,
        });
      }
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: err.message,
    });
  }
});

app.put("/updateStudent/:id", (req, res) => {
  try {
    const query = `UPDATE classdatabase.studentTable SET fullName = ?, email = ?  WHERE id = ${req.params.id}`;
    sql.query(query, [req.body.fullName, req.body.email], (err, data) => {
      if (err) {
        return res.status(400).json({
          message: "Error",
          error: err.message,
        });
      } else {
        return res.status(200).json({
          message: "student updated successfully",
        });
      }
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error",
      error: err.message,
    });
  }
});

app.delete("/student/:id", (req, res) => {
  const { id } = req.params;
  const query = `DELETE FROM classdatabase.studentTable where id = ${id}`;

  sql.query(query, (err, result) => {
    if (err) {
      return res.status(400).json({
        message: "Error",
        error: err.message,
      });
    } else {
      return res.status(200).json({
        message: "Student successfully deleted",
      });
    }
  });
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
