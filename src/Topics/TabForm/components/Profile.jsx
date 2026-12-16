

const Profile = ({ data, setFormData, errors }) => {

    const { name, age, email } = data;

    const handleChange = (e, item) => {

        setFormData(prevState => ({
            ...prevState,
            [item]: e.target.value
        }))
    }

    return (
        <div>
            <div>
                <label>Name:</label>
                <input type="text"
                    value={name}
                    onChange={(e) => handleChange(e, 'name')}
                />
            </div>
            {errors?.name && <span className="error">{errors.name}</span>}
            <div>
                <label>Age:</label>
                <input
                    type="text"
                    value={age}
                    onChange={(e) => handleChange(e, 'age')} />
            </div>
            {errors?.age && <span className="error">{errors.age}</span>}
            <div>
                <label>Email:</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => handleChange(e, 'email')} />
            </div>
            {errors?.email && <span className="error">{errors.email}</span>}
        </div>
    )
}

export default Profile