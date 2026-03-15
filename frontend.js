//NASA API (URL) 
//https://api.nasa.gov/planetary/apod?api_key=eUSVSzi4iDcHRhhhlQSNhvBtdlTh7ohnaszbWQ3X
//https://api.nasa.gov/planetary/apod?api_key=eUSVSzi4iDcHRhhhlQSNhvBtdlTh7ohnaszbWQ3X&date=2026-01-01
const nasaDate = document.getElementById("nasaDate")  // get input
const nasaShow = document.getElementById("nasaShow") // get button
const nasaImg = document.getElementById("nasaImg")   // get image
const reporterName =  document.getElementById("repoterName")
const reporterEmail =  document.getElementById("repoterEmail")
const send = document.getElementById("saveToDB")
const update = document.getElementById("update")
const delet = document.getElementById("delete")
const get = document.getElementById("get")

nasaShow.onclick = ()=>{
//   let Date = nasaDate.value
 let nasaApi = 'https://api.nasa.gov/planetary/apod?api_key=eUSVSzi4iDcHRhhhlQSNhvBtdlTh7ohnaszbWQ3X&date=' + nasaDate.value
    
 fetch(nasaApi).then((results)=>{ return results.json()}).then((results)=>{
        console.log(results.url)
        nasaImg.setAttribute('style', `background-image: url(${results.url})`)
        return imgURL = results.url
 })    
}
//Post(send data to db)
send.onclick = ()=>{
       //1)get data
       let dataToSend = { 'reporterName' : reporterName.value , 'reporterEmail' : reporterEmail.value , 'ImageURL' : imgURL }
       //2) 
       const saveUrl = 'http://localhost:2026/save' // url = api = hotline

        fetch(saveUrl,{
                method: 'POST',
                headers : {'content-type': 'application/json' },
                body: JSON.stringify(dataToSend)   
        })
}
//put(Update)
update.onclick = ()=>{
       //1)get data
       let updateData = { 'reporterName' : reporterName.value , 'reporterEmail' : reporterEmail.value , 'ImageURL' : imgURL }
       //2) 
       const updateUrl  = 'http://localhost:2026/update' // url = api = hotline

        fetch(updateUrl,{
                method: 'PUT',
                headers : {'content-type': 'application/json' },
                body: JSON.stringify(updateData)   
        })
}
//delete
delet.onclick = ()=>{
       //1)get data
       let deletData = { 'reporterName' : reporterName.value , 'reporterEmail' : reporterEmail.value , 'ImageURL' : imgURL }
       //2) 
       const deletUrl  = 'http://localhost:2026/delet' // url = api = hotline

        fetch(deletUrl,{
                method: 'DELETE',
                headers : {'content-type': 'application/json' },
                body: JSON.stringify(deletData)   
        })
}
//GET (view date from db)
get.onclick = ()=>{

const getUrl = `http://localhost:2026/get?reporterName=${reporterName.value}`

fetch(getUrl).then((results)=>{return results.json()}).then((results)=>{
     console.log(results)
})
}