import bcrypt from 'bcryptjs';
import dbConnect from '../../../../lib/mongodb';
import User from '../../../../lib/models/User';

export async function POST(req) {
  try {
    const { name, email, password, bio } = await req.json();

    if (!name || !email || !password) {
      return Response.json(
        { message: 'Name, email, and password are required' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return Response.json(
        { message: 'Password must be at least 6 characters long' },
        { status: 400 }
      );
    }

    await dbConnect();
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return Response.json(
        { message: 'User already exists with this email' },
        { status: 400 }
      );
    }

    const hashedPassword = bcrypt.hashSync(password, 12);
    
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      bio: bio || ''
    });

    return Response.json(
      { 
        message: 'User created successfully',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          bio: user.bio
        }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return Response.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
