let listPlayer = [
    {ID:1, name: "Nguyễn Văn A", position: "Thủ môn", age: 18, transferValue: 200, weakFoot: 3/5  },
    {ID:2, name: "Trần Văn B", position: "Hậu vệ", age: 20, transferValue: 300, weakFoot: 4/5  },
    {ID:3, name: "Nguyễn Văn C", position: "Thủ môn", age: 21, transferValue: 250, weakFoot: 2/5  },
    {ID:4, name: "Lê Văn D", position: "Tiền vệ", age: 17, transferValue: 100, weakFoot: 4/5  },
    {ID:5, name: "Hà Văn E", position: "Tiền đạo", age: 25, transferValue: 400, weakFoot: 5/5  },
];
const displayList = (listPlayer) => {
    return listPlayer.map((player) => {
        alert(
            `ID: ${player.id} | Tên: ${player.name} | Vị trí: ${player.position} | Tuổi: ${player.age} | Giá trị chuyển nhượng: ${transferValue} | Chân trái: ${weakFoot}`);
    });
}
const validateID = (listPlayer) =>{
    let id;
    let isValidateID;
    do{
        id = +prompt ("Nhập vào id cầu thủ: ");
        if(isNaN(id) || id<=0) alert("Vui lòng nhập lại id!");
        isValidateID = listPlayer.some((player) => player.id === id);
        if (isValidateID){
            alert("id đã có trước, vui lòng nhập lại id mới!");
        };
        }while (isNaN(id) || id <=0 ||isValidateID);
};
const validateName = (listPlayer) =>{
    let name;
    let checkName;
    do(
        name = prompt("Nhập vào tên cầu thủ: ")
        if (name) name = name.toUpperCase();
        checkName = listPlayer.some((player) => player.name === name);
        if (checkName){
            alert ("Cầu thủ này đã có trong đội!");
        }
    ) while(checkName);
};
const validateAge = (listPlayer) => {
    let age;
    do{
        age = +prompt ("Nhập tuổi của cầu thủ: ");
        if (isNaN(age) || age <=16 ||age >=41 ){
            alert("Tuổi cầu thủ cần trong khoảng 16 đến 41");
        }
    }while(isNaN(age)||age<16||age>41);
    return age;
};
const validateTransf = () =>{
    let transfer;
    do{
        transfer = +prompt("Nhập giá trị chuyển nhượng của cầu thủ (>=0): ");
        if (isNaN(transfer)|| transfer < 0){
            alert ("Vui lòng nhập lại!");
        }
    }while (isNaN(transfer))
}
const validateWeak = (listPlayer) => {
    let weakFoot;
    do{
        weakFoot = +prompt ("Nhập tỉ lệ chân trái của cầu thủ: ");
        if(isNaN(weakFoot) || weakFoot < 0 || weakFoot >5){
            alert ("Vui lòng nhập lại");
        }
    }while(isNaN(weakFoot));
    return weakFoot
}
const addPlayer = (listPlayer, newPlayer) => {
    listPlayer.push(newPlayer);
}
const deletePlayer = (listPlayer) => {
    let name = prompt ("Nhập tên cầu thủ muốn xóa: ");
    let deleteName = name.toUpperCase().trim();
}
const updatePlayer = (listPlayer, player) => {
    let name = prompt("Nhập tên cầu thủ muốn cập nhật: ");
    let 
}
const findPlayer = (player,minX) =>{
    return listPlayer.
}
let tranferValue = +prompt ("Nhập giá trị chuyển nhượng của cầu thủ: ");

let choice;
do {
    choice = prompt(`
    QUẢN LÝ ĐỘI HÌNH CẦU THỦ NGOẠI HẠNG ANH \n
    -----------------------------------------\n
    1. Xem toàn bộ danh sách cầu thủ \n
    2. Thêm cầu thủ mới\n
    3. Xóa cầu thủ\n
    4. Cập nhật thông tin\n
    5. Tìm kiếm cầu thủ\n
    6. Lọc cầu thủ theo vị trí + tổng giá trị chuyển nhượng vị trí\n
    7. Sắp xếp danh sách cầu thủ\n
    8. Thống kê đội bóng\n
    0. Thoát chương trình\n
    ------------------------------------------\n 
    Nhập lựa chọn của bạn (0-8):
    `);
    switch(choice){
        case 1:
            alert("Danh sách cầu thủ");
            displayList(listPlayer);
            break;
        case 2:
            let id = validateID(player);
            let name = validateName (player);
            let age = validateAge ();
            let transfer = validateTransf();
            let weakFoot = validateWeak();
            let position = prompt ("Nhập vào vị trí của cầu thủ: ");
            let newPlayer = { id, name, age, position, transfer, weakFoot};
            addPlayer (listPlayer, newPlayer);
            alert("Thêm cầu thủ thành công!!");
            break;
        case 3:
            let deleteName = prompt("Nhập vào tên cầu thủ muốn xóa: ");
            let nameToUpper1 = deleteName.toUpperCase().trim();
            let kiemTra = listPlayer.findIndex((player) => player.name === nameToUpper);
            let isCheck = confirm ("Xác nhận xóa cầu thủ?");
            if(kiemTra){
                if(deleteName!==-1){
                    deletePlayer(listPlayer);
                    alert("Xóa cầu thủ thành công");
                }else {
                    alert ("Xóa cầu thủ thất bại");
            }
        }
            break;
        case 4:
            let nameToUpper = prompt ("Nhập tên cầu thủ muốn cập nhật: ");
            let indexPlayer = listPlayer.findIndex ((player) => player.name===nameToUpper);
            if(indexPlayer!== -1){
                let newAge =validateAge ();
                let newTransfer = validateTransf();
                let newWeakFoot = validateWeak();
            }
            updatePlayer(listPlayer,newPlayerInfor);
            alert("Cập nhật cầu thủ thành công")
            break;
        case 5:
            let minX = +prompt ("Nhập vào giá trị chuyển nhượng nhỏ nhất: ");
            let playerArray = findPlayer(listPlayer,minX);
            console.log("Danh sách cầu thủ tìm kiếm:");
            console.table(playerArray);
            break;
        case 6:
            break;
        case 7:
            break;
        case 8:
            break;
        case 0:
            alert("Thoát chương trình!!");
            break;
        default:
            alert("Vui lòng nhập lựa chọn từ 0 đến 8!");
            break;
    }
}while(choice!==0);