# GymManagementSystem

A full-stack Gym Management System for managing gym members, payments, and administration.  
Built with Node.js, Express, SQLite (backend) and React, TypeScript (frontend).  
Supports multi-language UI (English, French, Arabic).

## Features

- **Admin Authentication**: Secure login for administrators.
- **Member Management**: Add, edit, delete, and view gym members.
- **Photo Uploads**: Upload and display member profile photos.
- **Payment Tracking**: Record and view payment history for each member.
- **Internationalization**: UI available in English, French, and Arabic.
- **Responsive Dashboard**: Manage members and payments from any device.

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```
   git clone https://github.com/yourusername/GymManagementSystem.git
   cd GymManagementSystem
   ```

2. **Backend Setup:**
   ```
   cd backend
   npm install
   npm run build
   npm start
   ```

3. **Frontend Setup:**
   ```
   cd ../frontend
   npm install
   npm start
   ```

4. **Access the App:**
   - Open your browser and go to `http://localhost:3000`

## Project Structure

```
GymManagementSystem/
  backend/
    src/
      index.ts
      gym.db
      ...
  frontend/
    src/
      components/
      i18n.ts
      ...
  README.md
  LICENSE
```

## Equity

We are committed to fostering an inclusive and equitable environment for all users and contributors.  
This project welcomes contributions from individuals of all backgrounds and identities.  
We strive to ensure accessibility and fairness in both our software and our community.

## License

MIT License

Copyright (c) 2025 [bratcho]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## Contact

For questions or support, please open an issue or contact the maintainer.