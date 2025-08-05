import { getServerSession } from 'next-auth';
import dbConnect from '../../../lib/mongodb';
import Post from '../../../lib/models/Post';
import User from '../../../lib/models/User';
import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';

// Import the same auth configuration used in [...nextauth]/route.js
const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          await dbConnect();
          
          const user = await User.findOne({ 
            email: credentials.email.toLowerCase() 
          });
          
          if (user && bcrypt.compareSync(credentials.password, user.password)) {
            return {
              id: user._id.toString(),
              name: user.name,
              email: user.email,
              bio: user.bio || ''
            };
          }
          return null;
        } catch (error) {
          console.error('NextAuth authorization error:', error);
          return null;
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.bio = user.bio;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.bio = token.bio;
      }
      return session;
    }
  },
  pages: {
    signIn: '/auth/signin',
    signUp: '/auth/signup'
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
};

export async function GET() {
  try {
    await dbConnect();
    const posts = await Post.find()
      .populate('author', 'name email bio')
      .sort({ createdAt: -1 })
      .limit(50);
    
    return Response.json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    return Response.json(
      { message: 'Error fetching posts' },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    // Get session with auth options
    const session = await getServerSession(authOptions);
    
    console.log('Session in POST:', session); // Debug log
    
    if (!session || !session.user) {
      return Response.json(
        { message: 'You must be logged in to create a post' },
        { status: 401 }
      );
    }

    const { content } = await req.json();

    if (!content || content.trim().length === 0) {
      return Response.json(
        { message: 'Post content is required' },
        { status: 400 }
      );
    }

    if (content.length > 500) {
      return Response.json(
        { message: 'Post content cannot exceed 500 characters' },
        { status: 400 }
      );
    }

    await dbConnect();
    
    console.log('Creating post with author ID:', session.user.id); // Debug log
    
    const post = await Post.create({
      content: content.trim(),
      author: session.user.id
    });

    const populatedPost = await Post.findById(post._id)
      .populate('author', 'name email bio');

    return Response.json(populatedPost, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);
    return Response.json(
      { message: 'Error creating post: ' + error.message },
      { status: 500 }
    );
  }
}
