# 03 - The Six REST Architectural Constraints

REST is defined by six constraints.

## 1. Client-Server
Separates user-interface concerns from data-storage concerns. This improves portability and allows client and server components to evolve independently.

## 2. Stateless
Each request from a client must contain the information needed to understand and process it. The server does not rely on stored client session context between requests.

## 3. Cacheable
Responses should define themselves as cacheable or non-cacheable. Caching can improve performance and reduce server load.

## 4. Uniform Interface
A consistent interface simplifies the architecture. Its four sub-constraints are:
- Identification of resources
- Manipulation of resources through representations
- Self-descriptive messages
- Hypermedia as the engine of application state (HATEOAS)

## 5. Layered System
A client cannot ordinarily tell whether it is connected directly to the end server or through intermediaries such as proxies, gateways or load balancers.

## 6. Code-On-Demand (optional)
A server can extend client functionality by transferring executable code, such as JavaScript. This is the only optional constraint.

## Why constraints matter
Together, these constraints promote scalability, evolvability, visibility and a uniform way to interact with resources. An API that uses HTTP and JSON does not automatically satisfy all REST constraints.
