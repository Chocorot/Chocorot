"use client";

import { useState, useEffect } from "react";
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword 
} from "firebase/auth";
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  limit, 
  serverTimestamp 
} from "firebase/firestore";
import type { FormEvent, ReactElement } from "react";
import { Alert, Button, CodeBlock, Field, Heading, Input, Separator, Spinner, Text, Window } from "@chocorot/lcdesign";
import { auth, db } from "@/lib/firebase";
import { useAuth } from "@/components/Firebase/AuthContext";
import { StandaloneScreen } from "@/components/lcd/StandaloneScreen";

interface TestDocument {
  id: string;
  [field: string]: unknown;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/** Developer-only Firebase check page (outside the locale routes, English only). */
export default function AuthDemoPage(): ReactElement {
  const { user, loading, signOut } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [testData, setTestData] = useState<TestDocument[]>([]);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleGoogleSignIn = async (): Promise<void> => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (err: unknown) {
      setError(errorMessage(err));
    }
  };

  const handleEmailAuth = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setError("");
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err: unknown) {
      setError(errorMessage(err));
    }
  };

  const addTestData = async (): Promise<void> => {
    if (!user) return;
    try {
      await addDoc(collection(db, "test-collection"), {
        text: "Hello from Firebase!",
        userId: user.uid,
        createdAt: serverTimestamp(),
      });
      fetchTestData();
    } catch (err: unknown) {
      setError(errorMessage(err));
    }
  };

  const fetchTestData = async (): Promise<void> => {
    if (!user) return;
    try {
      const q = query(
        collection(db, "test-collection"),
        where("userId", "==", user.uid),
        limit(5)
      );
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTestData(data);
    } catch (err: unknown) {
      setError(errorMessage(err));
    }
  };

  useEffect(() => {
    if (user) {
      fetchTestData();
    } else {
      setTestData([]);
    }
  }, [user]);

  if (loading) {
    return (
      <StandaloneScreen lang="en">
        <Spinner label="Loading" />
      </StandaloneScreen>
    );
  }

  return (
    <StandaloneScreen lang="en">
      <div className="flex w-full max-w-200 flex-col gap-6">
        <Heading level={1}>Firebase Backend Demo</Heading>

        {error && (
          <Alert variant="error" title="Error">
            <Text>{error}</Text>
          </Alert>
        )}

        {!user ? (
          <Window title={isSignUp ? "Create Account" : "Sign In"}>
            <div className="flex flex-col gap-4">
              <form onSubmit={handleEmailAuth} className="flex flex-col gap-4">
                <Field label="Email">
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </Field>
                <Field label="Password">
                  <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </Field>
                <Button type="submit" variant="primary" isDefault>
                  {isSignUp ? "Sign Up" : "Sign In"}
                </Button>
              </form>
              <Button variant="ghost" onClick={() => setIsSignUp(!isSignUp)}>
                {isSignUp ? "Already have an account? Sign In" : "Need an account? Sign Up"}
              </Button>
              <Separator variant="dotted" />
              <Button onClick={() => void handleGoogleSignIn()}>Sign in with Google</Button>
            </div>
          </Window>
        ) : (
          <>
            <Window title="Account">
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <Text className="site-muted">Signed in as</Text>
                  <Text>
                    <strong>{user.email || user.displayName}</strong>
                  </Text>
                </div>
                <Button onClick={() => signOut()}>Sign Out</Button>
              </div>
            </Window>

            <Window title="Firestore Test">
              <div className="flex flex-col gap-4">
                <div>
                  <Button variant="primary" onClick={() => void addTestData()}>
                    Add Document to Firestore
                  </Button>
                </div>
                <Heading level={3}>Recent Documents</Heading>
                {testData.length === 0 ? (
                  <Text className="site-muted">No documents found.</Text>
                ) : (
                  testData.map((doc) => <CodeBlock key={doc.id} code={JSON.stringify(doc, null, 2)} />)
                )}
              </div>
            </Window>
          </>
        )}
      </div>
    </StandaloneScreen>
  );
}
