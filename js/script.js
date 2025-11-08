// GET ADD EMPLOYEE FORM AND EMPLOYEE TABLE FROM THE DOM
let addEmp= document.getElementById('addForm');
let emp= document.getElementById('employees');
// SET A COUNT VARIABLE TO DISPLAY NEXT TO EMPLOYEES HEADER
let count=0;
// ADD EMPLOYEE
addEmp.addEventListener('submit', (e) => {

    // PREVENT FORM SUBMISSION
    e.preventDefault();
    // GET THE VALUES FROM THE TEXT BOXES
    let empId= document.getElementById('id').value;
    let empName=document.getElementById('name').value;
    let ext=document.getElementById('extension').value;
    let email=document.getElementById('email').value;
    let dep=document.getElementById('department').value;
    // INSERT A NEW ROW AT THE END OF THE EMPLOYEES TABLE
     let row= emp.insertRow();
    // INSERT A CELL FOR EACH ITEM WITHIN THE NEW ROW
     let cellEmp= row.insertCell(0);
      let cellName= row.insertCell(1);
       let cellExt= row.insertCell(2);
        let cellEmail= row.insertCell(3);
         let cellDep= row.insertCell(4);
         let cellDelete=row.insertCell(5);
        // APPEND THE TEXT VALUES AS TEXT NODES WITHIN THE CELLS
     cellEmp.appendChild(document.createTextNode(empId));
       cellName.appendChild(document.createTextNode(empName));
        cellExt.appendChild(document.createTextNode(ext));
         cellEmail.appendChild(document.createTextNode(email));
         cellDep.appendChild(document.createTextNode(dep));

    // CREATE THE DELETE BUTTON
     let delbtn= document.createElement('button');
     delbtn.className='btn btn-danger btn-sm float-end delete';
     let txtDel= document.createTextNode('X');
     delbtn.appendChild(txtDel);
     cellDelete.appendChild(delbtn);

    // RESET THE FORM
    addEmp.reset();
    // SET FOCUS BACK TO THE ID TEXT BOX
document.getElementById('id').focus();
    // INCREMENENT THE NUMBER OF EMPLOYEES IN THE TABLE
   count++;
   document.getElementById('empCount').textContent=`(${count})`;
})

// DELETE EMPLOYEE

emp.addEventListener('click',(e)=>{
    if(e.target.tagName==='BUTTON'){
 if(confirm("Are you sure you want to  delete this employee")){
        let row=e.target.closest('tr');
        emp.deleteRow(row.rowIndex);
        count--;
        document.getElementById('empCount').textContent=`(${count})`;
    }
    }
   
})