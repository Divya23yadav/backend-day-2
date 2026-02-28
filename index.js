// create server 
let http = require("http")

let server = http.createServer((req,res)=>{
  console.log("Request received")
  if(req.url=="/news"){//http://localhost:8000/news
let obj ={
    status:1,
    data:[
        {
            newsTitle:'ws',
            newsDes:"ws hello"
        },
        {
            newsTitle:'ilp',
            newsDes:"ilp hello"
        } // response 
    ]
}
res.end(JSON.stringify(obj))
  }
   if(req.url=="/about"){//http://localhost:8000/about

   }
   if(req.url=="/course"){
    
   }
   if(req.url=="/"){
    res.end("welcome to ws")
   }
  
})

server.listen(8000, () => {
  console.log("Server running on http://localhost:8000")
})