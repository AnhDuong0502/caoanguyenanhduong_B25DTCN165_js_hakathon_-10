let watchList=[
    {id:"M001",title:"Inception",direction:"Christopher-Nolan",genre:"Action",year:2010,rating:9.6},
    {id:"M002",title:"Bogia",direction:"Bong-Joon-ho",genre:"Horror",year:2010,rating:5.6},
    {id:"M003",title:"Civil-war",direction:"Bong-Joon-ho",genre:"Comedy",year:2016,rating:8.7},
    {id:"M004",title:"End-game",direction:"Bong-Joon-ho",genre:"Action",year:1998,rating:7.0},
    {id:"M005",title:"MuiPho",direction:"Bong-Joon-ho",genre:"Action",year:2012,rating:8.6}
];
let Genre=['Action', 'Drama', 'Sci-Fi', 'Comedy', 'Horror', 'Thriller']
const showMenu=()=>{
    let choice=+prompt(`
        ===film management system===
        1:Thêm Phim
        2:Xóa Phim
        3:Hiển thị Danh sách watchlist
        4:Cập nhật thông tin phim
        5:Tìm phim
        6:Lọc phim theo thể loại
        7:Tính điểm trung bình
        8:Sắp xếp theo năm phát hành
        9:Phân tích mức độ "cổ điển" vs "hiện đại" trong watchlist
        0:Thoát
        `);
        return choice;
};
function addNewfilm(){
    let id,title,direction,genre,year,rating;
        do{
            id=prompt(`Mời nhập id phim cần thêm:`);
            if(watchList.some(filim=>filim.id===id)){
                alert(`ID đã tồn tại, vui lòng nhập id khác`)
            }
        }while(watchList.some(film=>film.id===id))
        do{
            title=prompt(`Mời nhập tiêu đề phim cần thêm:`).toLocaleLowerCase();
            if(watchList.find(film=>film.title.toLocaleLowerCase()===title)){
                alert(`Phim này đã có trong watchlist`);
            }
            direction=prompt(`Mời bạn nhập tên tác giả`)
        }while(watchList.find(film=>film.title===title));
        do{
            year=+prompt(`Nhập năm phát hanh của phim:`);
            if(year<1900||year>2026||!(Number.isInteger(year))){
                alert(`Năm phát hành không hợp lệ`)
            }
        }while(year<1900||year>2026||!(Number.isInteger(year)));
        do{
            rating=+prompt(`Nhập điểm rating :`);
            if(!Number.isFinite(rating)||rating<1.0||rating>10.0){
                alert(`Điểm rating phải là số từ 1.0 đến 10.0.`)
            }
        }while(!Number.isFinite(rating)||rating<1.0||rating>10.0)
        do{
            genre=prompt(`Mời nhập kiểu phim cần thêm:`);
            if(Genre.every(ge=>ge!==genre)){
                alert(`Thể loại không hợp lệ. Phải là một trong các giá trị: 'Action', 'Drama', 'Sci-Fi', 'Comedy', 'Horror', 'Thriller'.`);
            }
        }while(Genre.every(ge=>ge!==genre))
    let newFilm={

        id:id,
        title:title,
        direction:direction,
        genre:genre,
        year:year,
        rating:rating,
    };
    watchList.push(newFilm);
}
function deleteFilm(){
    let title=prompt(`Nhập tên phim cần xóa :`);
    let result= watchList.find(film=>film.title.toLocaleLowerCase()===title.toLocaleLowerCase());
    
    if(!result){
        alert(`Không tìm thấy film`)
        return;
    } 
    let confirmDelete=prompt(`Bạn có muốn xóa phim này ko(có:yes)(Hủy thao tác nhấn hủy)`)
    if(confirmDelete===null){
        alert(`Hủy thao tác`);
    }else if(confirmDelete==="yes"){
        watchList.splice(watchList.indexOf(result), 1);
        alert(`Xóa phim thành công`)
    }
}
function showWatchlist(){
    let result=watchList.forEach(film => console.log(`ID:${film.id}-Title:${film.title}-Director-${film.direction}-Genre:${film.genre}-Year:${film.year}-Rating${film.rating}`)
    )
    console.log(result);
}
function updateFilm(){
    let rating, genre;

    let title=prompt(`Nhập tên phim cần sửa :`);
    let result= watchList.find(film=>film.title.toLocaleLowerCase()===title.toLocaleLowerCase());
    
    if(!result){
        alert(`Không tìm thấy film`)
        return;
    }else{
        do{
            rating=+prompt(`Nhập điểm rating :`);
            if(!Number.isFinite(rating)||rating<1.0||rating>10.0){
                alert(`Điểm rating phải là số từ 1.0 đến 10.0.`)
            }
        }while(!Number.isFinite(rating)||rating<1.0||rating>10.0);
         do{
            genre=prompt(`Mời nhập kiểu phim cần sửa:`);
            if(Genre.every(ge=>ge!==genre)){
                alert(`Thể loại không hợp lệ. Phải là một trong các giá trị: 'Action', 'Drama', 'Sci-Fi', 'Comedy', 'Horror', 'Thriller'.`);
            }
        }while(Genre.every(ge=>ge!==genre));    
    alert(`Đã cập nhật thành công phim ${result.title}-${result.year}`)
        }
    }
function findFilm(){
    let title=prompt(`Mời bạn nhập tên phim cần tìm kiếm`);
     let result= watchList.find(film=>film.title.toLocaleLowerCase()===title.toLocaleLowerCase());
     if(!result){
        alert(`Không tìm thấy film`)
        return;
    } else{
        console.log(`ID:${result.id}-Title:${result.title}-Director-${result.direction}-Genre:${result.genre}-Year:${result.year}-Rating${result.rating}`)
    }
}
function filterFilm(){
    let genreneed=prompt(`Nhập thể loại phim cần lọc`);
    let result= watchList.filter(film=>film.genre.toLocaleLowerCase()===genreneed.toLocaleLowerCase()).map(film=>film.title);
    if(!result){
        alert(`Hiện tại watchlist chưa có phim thể loại ${genreneed}`)
    }else{
        console.log(`Danh sách phim thuộc thể loại ${genreneed} là ${result}`);
    }
    
}
function averageRating(){
    let total=watchList.length;
    let result=watchList.reduce((total,film)=>total+=film.rating,0);
    let ave=(result/total).toFixed(1);
    console.log(`Điểm trung bình của  watchlist: ${ave}`);
}
function sortFilm(){
    let result,result2;
    let num=+prompt(`Lựa chọn kiểu sắp xếp:
        1: Tăng dần
        2:Giảm dần`)
    switch(num){
        case 1:
            result=watchList.sort((a,b)=>a.year-b.year).map(film=>film.title);
            console.log(`Danh sách phim tăng dần theo năm phát hành ${result}`);
        case 2:
             result2=watchList.sort((c,d)=>d.year-c.year).map(film=>film.title);
             console.log(`Danh sách phim giảm dần theo năm phát hành ${result2}`);
    }
}
const main = () => {
  let condition = true;

  while (condition) {
    switch (showMenu()) {
      case 1: addNewfilm(); break;
      case 2: deleteFilm(); break;
      case 3: showWatchlist(); break;
      case 4: updateFilm(); break;
      case 5: findFilm(); break;
      case 6: filterFilm(); break;
      case 7: averageRating(); break;
      case 8: sortFilm();  break;
      case 9:  break;
      case 0:
        alert("See you later!");
        condition = false;
        break;

      default:
        alert("Lua chon khong hop le!!!");
    }
  }
};

main();