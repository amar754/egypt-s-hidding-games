<?php
$username=$_REQUEST['username'];
$comment=$_REQUEST['comment'];
$email=$_REQUEST['email'];

if(isset($_POST['btnlogin']))
{
    $host="localhost";
    $user="root";
    $password="";
    $db="user_info";

    $conn = mysqli_connect($host,$user,$password,$db);
    $query = "SELECT * FROM information WHERE username = '$username'";
    $result = mysqli_query($conn, $query);

   
    

    $insert="insert into information (username,password,email) values('$username', '$comment','$email')";
    mysqli_query($conn,$insert);
    if($conn){
        echo"<script>alert('Thanks for sharing your opinion')</script>";
    }
    else{
       echo"<script>alert('try again')</script>";
    }
    
}



?>
