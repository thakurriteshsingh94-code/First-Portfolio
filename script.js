const fields={
  fullName:document.getElementById("fullName"),idNumber:document.getElementById("idNumber"),
  course:document.getElementById("course"),department:document.getElementById("department"),
  dob:document.getElementById("dob"),bloodGroup:document.getElementById("bloodGroup"),
  phone:document.getElementById("phone"),email:document.getElementById("email"),
  validUntil:document.getElementById("validUntil"),institution:document.getElementById("institution"),
  address:document.getElementById("address")
};
const preview={
  fullName:document.getElementById("previewName"),idNumber:document.getElementById("previewId"),
  course:document.getElementById("previewCourse"),department:document.getElementById("previewDepartment"),
  phone:document.getElementById("previewPhone"),dob:document.getElementById("previewDob"),
  bloodGroup:document.getElementById("previewBlood"),email:document.getElementById("previewEmail"),
  address:document.getElementById("previewAddress"),validUntil:document.getElementById("previewValid"),
  institution:document.getElementById("previewInstitution")
};

function formatDate(value){
  if(!value)return "—";
  return new Date(value+"T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});
}

function updatePreview(){
  preview.fullName.textContent=fields.fullName.value.trim()||"FULL NAME";
  preview.idNumber.textContent=fields.idNumber.value.trim()||"STU-0000";
  preview.course.textContent=fields.course.value.trim()||"Course / Designation";
  preview.department.textContent=fields.department.value.trim()||"Department";
  preview.phone.textContent=fields.phone.value.trim()||"Phone number";
  preview.dob.textContent=formatDate(fields.dob.value);
  preview.bloodGroup.textContent=fields.bloodGroup.value.trim()||"—";
  preview.email.textContent=fields.email.value.trim()||"—";
  preview.address.textContent=fields.address.value.trim()||"—";
  preview.validUntil.textContent=formatDate(fields.validUntil.value);
  preview.institution.textContent=fields.institution.value.trim().toUpperCase()||"YOUR INSTITUTION";
}
Object.values(fields).forEach(field=>field.addEventListener("input",updatePreview));

function showImage(inputId,imageId,placeholderId){
  document.getElementById(inputId).addEventListener("change",function(){
    const file=this.files[0],image=document.getElementById(imageId),placeholder=document.getElementById(placeholderId);
    if(!file){image.hidden=true;placeholder.hidden=false;image.removeAttribute("src");return;}
    if(!file.type.startsWith("image/")){alert("Please select an image file.");this.value="";return;}
    const reader=new FileReader();
    reader.onload=event=>{image.src=event.target.result;image.hidden=false;placeholder.hidden=true;};
    reader.readAsDataURL(file);
  });
}
showImage("photoInput","previewPhoto","photoPlaceholder");
showImage("signatureInput","previewSignature","signaturePlaceholder");

document.getElementById("idForm").addEventListener("reset",()=>{
  setTimeout(()=>{
    updatePreview();
    ["previewPhoto","previewSignature"].forEach(id=>{
      const image=document.getElementById(id);image.hidden=true;image.removeAttribute("src");
    });
    document.getElementById("photoPlaceholder").hidden=false;
    document.getElementById("signaturePlaceholder").hidden=false;
  },0);
});
document.getElementById("printBtn").addEventListener("click",()=>window.print());
updatePreview();
