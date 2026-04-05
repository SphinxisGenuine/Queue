import express from "express";
const app = express();
app.use(express.json());
// const inmem:Map<string,job>= new Map()
const queue = [];
app.post('/send-email', async (req, res) => {
    const { userId } = req.body;
    const jobid = crypto.randomUUID();
    const obj = {
        jobId: jobid,
        userId: userId
    };
    queue.push(obj);
    res.json({ msg: "success", });
    console.log(queue);
});
app.listen(3000, () => {
    console.log("THE port is runnning on port 3000");
});
//# sourceMappingURL=index.js.map