import "./Registration.css";
import { useState } from "react";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaLock,
  FaIdCard,
  FaImage,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Registration() {

  const [showPassword, setShowPassword] = useState(false);
  const[errors, setErrors] = useState({})

  const [addressCount, setAddressCount] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    address: "",
    gender: "",
    contact: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    idProof: "",
    vegetable: "",
    fruit: "",
    image: null,
  });

  const handleChange = (e) => {

    const { name, value, files } = e.target;

    if (name === "image") {

        setFormData({
            ...formData,
            image: files[0]
        });

        return;
    }

    let newValue = value;

    if (name === "name") {
        newValue = value.replace(/[^A-Za-z ]/g, "");
    }

    if (name === "age") {
        newValue = value.replace(/\D/g, "");

        if (newValue > 99) return;
    }

    if (name === "contact") {
        newValue = value.replace(/\D/g, "");

        if (newValue.length > 10) return;
    }

    if (name === "address") {

        if (value.length > 20) return;

        setAddressCount(value.length);
    }

    if (name === "username") {

        if (value.length > 8) return;

    }

    setFormData({
        ...formData,
        [name]: newValue
    });

};
const handleSubmit = (e) => {

    e.preventDefault();

    let error = {};

    if (!/^[A-Za-z ]+$/.test(formData.name))
        error.name = "Letters only";

    if (formData.age === "" || Number(formData.age) > 99)
        error.age = "Invalid age";

    if (formData.contact.length !== 10)
        error.contact = "10 digits required";

    if (formData.username.length < 7 || formData.username.length > 8)
        error.username = "7-8 characters";

    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{7,8}$/;

    if (!passwordRegex.test(formData.password))
        error.password = "Weak Password";

    if (formData.password !== formData.confirmPassword)
        error.confirmPassword = "Passwords do not match";

    setErrors(error);

    if (Object.keys(error).length === 0) {

        alert("Registration Successful");

    }

};

  return (

<div className="container">

<div className="card">

<div className="heading">

<h1>Personal Details</h1>

<p>Validation Form</p>

</div>

<form on submit ={handleSubmit}>

<div className="grid">



<div className="inputField">

<label>

Full Name

</label>

<div className="inputBox">

<FaUser/>

<input
type="text"
name="name"
placeholder="e.g. Rahul Sharma"
value={formData.name}
onChange={handleChange}
/>

</div>

{errors.name && (
  <small className="error">{errors.name}</small>
)}

<small>Letters & spaces only</small>

</div>



<div className="inputField">

<label>

Age

</label>

<div className="inputBox">

<input
type="text"
name="age"
placeholder="e.g. 24"
maxLength="2"
value={formData.age}
onChange={handleChange}
/>

</div>

{errors.age && (
  <small className="error">{errors.age}</small>
)}

{errors.contact && (
  <small className="error">{errors.contact}</small>
)}

<small>10 digits only</small>

</div>



<div className="inputField full">

<label>

Address

</label>

<div className="inputBox">

<FaMapMarkerAlt/>

<input
type="text"
name="address"
maxLength="20"
placeholder="Street / Colony / Block"
value={formData.address}
onChange={handleChange}
/>

</div>

<span className="counter">

{addressCount}/20

</span>

</div>



<div className="inputField">

<label>

Gender

</label>

<div className="radio">

<label>

<input
type="radio"
name="gender"
value="Male"
onChange={handleChange}
/>

Male

</label>

<label>

<input
type="radio"
name="gender"
value="Female"
onChange={handleChange}
/>

Female

</label>

<label>

<input
type="radio"
name="gender"
value="Other"
onChange={handleChange}
/>

Other

</label>

</div>

</div>



<div className="inputField">

<label>

Contact

</label>

<div className="inputBox">

<FaPhone/>

<input
type="text"
name="contact"
maxLength="10"
placeholder="9876543210"
value={formData.contact}
onChange={handleChange}
/>

</div>

<small>10 digits only</small>

</div>



<div className="inputField full">

<label>

Email ID

</label>

<div className="inputBox">

<FaEnvelope/>

<input
type="email"
name="email"
placeholder="example@gmail.com"
value={formData.email}
onChange={handleChange}
/>

</div>

</div>


<div className="inputField">

<label>

ID Proof

</label>

<div className="inputBox">

<FaIdCard/>

<input
type="text"
name="idProof"
placeholder="Aadhar / PAN"
value={formData.idProof}
onChange={handleChange}
/>

</div>

</div>



<div className="inputField">

<label>

Upload Image

</label>

<div className="upload">

<FaImage/>

<input
type="file"
name="image"
accept="image/*"
onchange={handleChange}
/>

</div>
{formData.image && (
  <img
    src={URL.createObjectURL(formData.image)}
    alt="Preview"
    className="preview"
  />
)}

</div>



<div className="inputField">

<label>

Vegetable

</label>

<select
name="vegetable"
onChange={handleChange}
>

<option>Select</option>

<option>Potato</option>

<option>Tomato</option>

<option>Onion</option>

<option>Carrot</option>

<option>Peas</option>

</select>

</div>



<div className="inputField">

<label>

Fruit

</label>

<select
name="fruit"
onChange={handleChange}
>

<option>Select</option>

<option>Apple</option>

<option>Mango</option>

<option>Banana</option>

<option>Orange</option>

<option>Grapes</option>

</select>

</div>



<div className="inputField">

<label>

Username

</label>

<div className="inputBox">

<FaUser/>

<input
type="text"
name="username"
placeholder="7-8 characters"
value={formData.username}
onChange={handleChange}
/>

</div>
{errors.username && (
  <small className="error">{errors.username}</small>
)}
</div>



<div className="inputField">

<label>

Password

</label>

<div className="inputBox">

<FaLock/>

<input
type={showPassword ? "text" : "password"}
name="password"
placeholder="Create password"
value={formData.password}
onChange={handleChange}
/>

<span
className="eye"
onClick={() =>
setShowPassword(!showPassword)
}
>

{showPassword ?

<FaEyeSlash/>

:

<FaEye/>

}

</span>

</div>
{errors.password && (
  <small className="error">{errors.password}</small>
)}

<small>

1 Uppercase | 1 Lowercase | 1 Digit | 1 Special

</small>

</div>



<div className="inputField">

<label>

Confirm Password

</label>

<div className="inputBox">

<FaLock/>

<input
type="password"
name="confirmPassword"
placeholder="Re-enter password"
value={formData.confirmPassword}
onChange={handleChange}
/>

</div>
{errors.confirmPassword && (
  <small className="error">
    {errors.confirmPassword}
  </small>
)}

</div>

</div>

<div className="buttons">

<button
type="reset"
className="resetBtn"
>

Reset

</button>

<button
type="submit"
className="submitBtn"
>

Register

</button>

</div>

</form>

</div>

</div>

);

}

export default Registration;