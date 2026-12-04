import bookModel from "./book.model.js";
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
//config
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

//POST responce to DB
const book_postHandler = async (res_data) => {
  if (Array.isArray(res_data)) {
    await bookModel.insertMany(res_data);
    return { msg: "OK" };
  } else {
   await bookModel.create(res_data);
    return { msg: "OK" };
  }
};

app.post("/books_POST", async (req, res) => {
  try {
    const req_body = await req.body;
    if (!req_body) {
      res.json({ message: "Please Provide data" });
    }
    const responce = await book_postHandler(req_body);

    if (responce.msg === "OK") {
      return res
        .status(200)
        .json({ message: "Data Uploaded to db successfully" });
    } else {
      return res.status(400).json({ message: "an error oquired" });
    }
  } catch (error) {
    if (error.code === 11000) {
      return res.status(401).json("Duplicate Entry");
    } else {
      return res.status(500).json("an error oquired");
    }
  }
});

//GET Responce From DB
const allBooks = async () => {
  const data = await bookModel.find({});
  return data;
};
app.get("/books", async (req, res) => {
  try {
    const booksfromDB = await allBooks();
    if (!booksfromDB) {
      return res.status(404).json({ message: "NO books are Present" });
    } else {
      return res.status(200).json(booksfromDB);
    }
  } catch (error) {
    res.status(500).json({ error: "an error oquired" });
  }
});

//Delete the Data 

const bookDeleteHandler=async(id)=>{
await bookModel.findOneAndDelete({_id:id})
}


app.delete("/bookes_delete/:id",async(req,res)=>{
  try{
const bookId=  req.params.id;
  await bookDeleteHandler(bookId)
  res.status(200).json({message:"Book Deleted successfully"})
}
  catch(err){
  res.status(500).json({message:"an error oquired!"})
  }
})
//DB connection handler
const ConnectionHandler = async () => {
  try {
    await mongoose.connect(process.env.MongoURL);
    console.log("Server connected to DB successfully");

    app.listen(process.env.PORT || 4118);
    console.log(`Server started on port ${4118}`);
  } catch (error) {
    console.log(error);
  }
};
ConnectionHandler();
