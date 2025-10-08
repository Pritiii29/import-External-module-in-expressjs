const express = require('express');
const app = express();
const userRouter = require('./Routes/userRouter');
const hostRouter = require('./Routes/hostRouter')

app.use(express.urlencoded({ extended: true}));
app.use(userRouter);
app.use(hostRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on the port of the localhost:${PORT}`);
});