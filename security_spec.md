# Athenaa Firestore Security Specification

## 1. Data Invariants
1. **UserProfile (`/users/{userId}`)**:
   - A `UserProfile` document ID `{userId}` must match `request.auth.uid` and satisfy `isValidId(userId)`.
   - Only the authenticated owner (`request.auth.uid == userId`) can `get`, `create`, or `update` their own profile; `list` and `delete` are forbidden to prevent enumeration of PII (`email`).
   - `uid` and `createdAt` are immutable once created (`incoming().uid == existing().uid && incoming().createdAt == existing().createdAt`).
   - Timestamps `createdAt` (on create) and `updatedAt` (on create/update) must equal `request.time`.
2. **ContainerInstance (`/containers/{containerId}`)**:
   - A `ContainerInstance` document cannot exist without a valid `ownerId` matching `request.auth.uid` AND an existing parent user document `exists(/databases/$(database)/documents/users/$(request.auth.uid))`.
   - `read` (`get` and `list`) is strictly restricted to documents where `resource.data.ownerId == request.auth.uid`.
   - Updates must use the Action-Based Update Pattern (`affectedKeys().hasOnly(['status', 'updatedAt'])` or `affectedKeys().hasOnly(['name', 'repoUrl', 'branch', 'updatedAt'])`), preserving `ownerId` and `createdAt`.

## 2. The "Dirty Dozen" Payloads
1. **Shadow Field Injection on UserProfile**: `{ uid: "user1", name: "Budi", email: "budi@mail.id", subdomainPrefix: "budi", isAdmin: true, createdAt: SERVER_TIME, updatedAt: SERVER_TIME }` -> Rejected by `hasOnly()`.
2. **Identity Spoofing on UserProfile**: Authenticated as `user1`, writing to `/users/user2` with `{ uid: "user2", ... }` -> Rejected by `request.auth.uid == userId && data.uid == request.auth.uid`.
3. **Oversized String DoW on UserProfile**: `name` of 5,000 characters -> Rejected by `data.name.size() <= 80`.
4. **Invalid Subdomain Pattern**: `subdomainPrefix: "INVALID_UPPERCASE!"` -> Rejected by `data.subdomainPrefix.matches('^[a-z0-9\\-]+$')`.
5. **PII Enumeration via List on `/users`**: Authenticated user runs `getDocs(collection(db, 'users'))` -> Rejected because `allow list: if false;` on `/users/{userId}`.
6. **Cross-User PII Read on `/users/{otherUid}`**: Authenticated as `user1`, reading `/users/user2` -> Rejected by `request.auth.uid == userId`.
7. **Forged Client Timestamp on UserProfile**: `createdAt: Timestamp.fromMillis(1000)` -> Rejected by `incoming().createdAt == request.time`.
8. **Orphaned Container Creation**: Creating `/containers/c1` when `/users/$(request.auth.uid)` does not exist -> Rejected by `exists(/databases/$(database)/documents/users/$(request.auth.uid))`.
9. **Container Owner Spoofing on Create**: Authenticated as `user1`, creating container with `ownerId: "user2"` -> Rejected by `data.ownerId == request.auth.uid`.
10. **Invalid Container Status Enum**: Updating container `status` to `"HACKED"` -> Rejected by `data.status in ['RUNNING', 'STOPPED', 'RESTARTING']`.
11. **Unscoped Container List Query**: Running `getDocs(collection(db, 'containers'))` without `where('ownerId', '==', uid)` -> Rejected by `allow list: if isSignedIn() && resource.data.ownerId == request.auth.uid`.
12. **Immutable Field Mutation on Update**: Updating `createdAt` or `ownerId` on an existing container -> Rejected by `affectedKeys().hasOnly(...)` and immutability gates.
