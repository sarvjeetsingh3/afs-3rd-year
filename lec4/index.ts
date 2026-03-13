// Type narrowing 

//union--type wedening

function someValue(arg:string | number | boolean){
    if(typeof arg === "string"){
      return  arg.toLowerCase(); // error because arg can be string or number or boolean
   }
   return arg;
}
someValue("hello");
someValue(12345);
someValue(true);

  interface Employee {
    empId:string;
    name:string;    
    salary:number;
    phone:number;
   }
   type TeamLead={
    empId:string;
    name:string;
    salary:number;
    projectID:string;
   }

   //Create a type which has Employee property or TeamLead or both;
    type EmpOrTeamLead = Employee | TeamLead;

    let e: EmpOrTeamLead = {
        empId:"cb2023_Project",
        name:"john",
        salary:50000,
        projectID:"P1001"
    };

    function returnPhone(args:EmpOrTeamLead){
        if("phone" in args){
            return args.phone;
        }
        return 0;

    }
    returnPhone(e);