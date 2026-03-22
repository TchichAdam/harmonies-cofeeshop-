<?php
$Nom=$_POST['nom'];
$Telephone=$_POST['telephone'];
$Email=$_POST['email'];
$Sujet=$_POST['sujet'];
$Message=$_POST['message'];

//VERIFICATION QUE LES CHAMPS NE SONT PAS VIDE
if( empty($Nom) || empty($Telephone)|| empty($Email)|| empty($Sujet) || empty($Message)  ){
echo"veuillez entrez tous les champs";
exit;
}
$dsn="mysql:host=localhost;dbname=mywebsite";
$utilisateur="root";
$motdepasse="";
$pdo=new pdo ($dsn,$utilisateur,$motdepasse);

$sql="insert into contact(nom,telephone,email,sujet,message)values(:Nom,:Telephone,:Email,:Sujet,:Message)";
$vsql=$pdo->prepare($sql);
if (
$vsql->execute([

    'Nom'=>$Nom,
    'Telephone'=>$Telephone,
    'Email'=>$Email,
    'Sujet'=>$Sujet,
    'Message'=>$Message,
])){ echo "done!";
}
else{
echo"erreur";}

?>