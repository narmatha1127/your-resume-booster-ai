const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

mongoose.connect('mongodb://127.0.0.1:27017/resumebooster').then(async () => {
  const hash = await bcrypt.hash('Test@1234', 10)
  await mongoose.connection.collection('users').updateOne(
    { email: 'narmatha19022023@gmail.com' },
    { $set: { password: hash } }
  )
  console.log('Password set directly to Test@1234')
  mongoose.disconnect()
})
```

**Step 2** — In your backend terminal run:
```
node resetpass.js
```

You should see:
```
Password set directly to Test@1234
```

**Step 3** — Login at `http://localhost:5173/login` with:
- **Email:** `narmatha19022023@gmail.com`
- **Password:** `Test@1234`

**Step 4** — After login works, delete the file:
```
del resetpass.js
