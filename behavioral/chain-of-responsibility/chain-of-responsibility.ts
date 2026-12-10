interface Applicant {
    name:string,
    hasPassport:boolean ,
    hasCertificate:boolean,
    hasResidence:boolean,
}

interface IHandler {
    setNext(handler:IHandler): IHandler 

    handle(applicant: Applicant):boolean 
}

abstract class BaseHandler implements IHandler {
    protected next : IHandler | null = null
    setNext(handler: IHandler): IHandler {
        this.next = handler
        return this.next 
    }
    handle(applicant: Applicant): boolean {

        if (this.next) {
            return this.next.handle(applicant) ;
        } else {
            return true ;
        }
        
    }
}

class PassportCheck extends BaseHandler {
   handle (applicant : Applicant): boolean {

       if (!applicant.hasPassport) {
          console.log(`Dont have a passport ${applicant.name}`) ;
          return false
       } else {
          console.log(`You have a passport ${applicant.name}`) ; 
          return super.handle(applicant) ;
       }
   }
}

class CerificateCheck extends BaseHandler {
    handle(applicant: Applicant): boolean {
        if (!applicant.hasCertificate) {
            console.log(`You dont have Certificate ${applicant.name}`);
            return false 
        } else {
            console.log(`You have a Certificate ${applicant.name}`)
            return super.handle(applicant) ;
        }
    }
}

class ResidenceCheck extends BaseHandler {
    handle(applicant: Applicant): boolean {
        if (!applicant.hasResidence) {
            console.log(`You dont have Residence ${applicant.name}`);
            return false 
        } else {
            console.log(`You have a Residence ${applicant.name}`)
            return super.handle(applicant) ;
        }
    }
}

const passport = new PassportCheck() 
const certficate = new CerificateCheck() 
const residence = new ResidenceCheck() ; 

passport.setNext(certficate).setNext(residence)

const person1:Applicant = {name:"ani", hasCertificate:true , hasPassport:true , hasResidence:true}  ;
const person2:Applicant = {name:"gexam", hasCertificate:false , hasPassport:true , hasResidence:true}  ;
const person3:Applicant = {name:"ando", hasCertificate:true , hasPassport:false , hasResidence:true}  ;
const person4:Applicant = {name:"hegnar", hasCertificate:true , hasPassport:false , hasResidence:false} ; 

passport.handle(person1) ;
passport.handle(person2) ;
passport.handle(person3) ;
passport.handle(person4) ;