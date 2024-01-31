# Important information for Deadline 1


:bangbang:&nbsp;&nbsp;**This chapter should be completed by Deadline 1** *(see course information at [Lovelace](http://lovelace.oulu.fi/ohjelmoitava-web/ohjelmoitava-web/))*

---
<details>
<summary>
:bookmark_tabs:&nbsp;&nbsp;<strong>Chapter summary</strong>
</summary>

<bloquote>
This chapter must provide a good overview of the Web API that your group is going to develop during the course, and some insight into the (imaginary) microservice architecture it will be a part of. You should not focus in implementation aspects such as database structure,  interfaces or the request/responses formats. We recommend that you look into existing APIs (see Related work below) before writing the description for your own API.

<h3>Chapter GOALS:</h3>
<ol>
<li>Understand what is an API</li>
<li>Describe the project topic API</li>
<li>Describe how the API would be used as part of a larger architecture</li>
</ol>
</bloquote>

</details>

---

<details>
<summary>
:heavy_check_mark:&nbsp;&nbsp;&nbsp;&nbsp; <strong>Chapter evaluation (max 5 points)</strong>
</summary>

<bloquote>
You can get a maximum of 5 points after completing this Chapter. More detailed evaluation is provided in the evaluation sheet in Lovelace.
</bloquote>

</details>

---

# RESTful API description
## Overview
<details>
<summary>
:bookmark_tabs:&nbsp;&nbsp;<strong>Content that must be included in the section</strong>
</summary>

<bloquote>

Describe the API you are going to implement. Also describe the larger imaginary architecture that would exist around that API - while you do not need to implement these other components, they will be helpful in imagining context for your API. Your API will be a component that stores, and offers an interface to, some important data in the larger ecosystem. Think about a larger system, and then take out one key piece to examine - this will be your API.

Describe the API briefly and comment what is the main functionality that it exposes. Focus in the API not in any specific application that is using this API. Take into account that in the end, a WEB API is an encapsulated functionality as well as the interface to access that functionality. Remember that your API is just one part of a larger machine. It does not need to do everything. There will be other components in the system to do those things. This course focuses on creating a small API in detail - thinking too big from the start will drown you in work later. 

A really short version of an overview for the RESTful Web API could be: 

<em>“The discussion forum Web API offers different functionalities to structure non-real-time conversations among the people of a group about topics they are interested in certain topic. Messages are grouped in Threads, that at the same time are grouped in Topics. The messages are accessible to anyone, but posts can only be created by providing credentials of a registered user [...] This API could exist as part of an online learning environment system where it is responsible for offering discussion forum features that can be included in other components of the learning environment. For example, a programming task (managed by a different component) can include its own discussion board managed by the discussion forum API[...]“</em>

</bloquote>

</details>

---

The portfolio project API offers users the functionality to manage and document their projects for portfolio purposes. The API will support creation and modification of individual projects. Each project may have one owner and multiple collaborators who may or may not have the ability to modify the project through the API. Users can make their projects public, private or protected depending if they want their project to be available for other un-authenticated users, authenticated users or only themselves.

Imagine a company that subcontract their employees to other companies. This API could exist as a part of their websites tech stack. All the employees could document their personal and/or publicly available projects to the API so a potential employer can easily view the capabilities of each employee through their project portfolio. Additionally an individual developer might also use this API for the same purpose on their own website.

As the API will be quite generic it could also be used by any company to document their project portfolio(houses the have built, products created, etc).

---


## Main concepts and relations
<details>
<summary>
:bookmark_tabs:&nbsp;&nbsp;<strong>Content that must be included in the section</strong>
</summary>

<bloquote>
<strong>Define</strong> the <strong>main concepts</strong> and describe the <strong>relations</strong> among them textually. Roughly, a concept is a real-world entity that is expected to be of interest to users or other services. This section will be a guideline for choosing your resources to implement in Deadline 3. Students should remember that some of the concepts might not be a resource by themselves, but just a part of it (resource property). In this section, students should not describe the RESTful resources, but identify which are the main ideas of the API. Do not forget to include the relations among the concepts.

A description of the main concepts for the Forum API could be: 

<em>"The API permits users send messages. The forum contains a list of categories and a list of users. Each category specifies a name, a description and a thread. A thread is [...]The forum may contain 0 or more categories… Each category may have 0 or more threads… Users can write and read messages to a forum thread. A user has a profile, basic information, activity information (stores, for instance, all the messages sent by a user, the messages marked as favorites). [...]The user history contains information of the last 30 messages sent by the user.[…]"</em>

Include a diagram which shows the relations among concepts.

This section is important because it outlines the concepts that you will later implement. In particular, the diagram defined here will follow you throughout the project report and you will be adding more details to it. 


</bloquote>

</details>

---

PPA API will provide the user different endpoints for creating, modifying and querying projects contained in its database. 

Project{}
The main concept of the API is the Project object, which can have relations to other projects. For example a project can have one parent project and multiple children projects that allows a single non-technical project entry to have multiple more detailed/technical project entries which in turn might have even more projects. Ex. Chat application project could contain chat-app-backend and chat-app-frontend projects. Furthermore chat-app-backend can have as children user-microservice, chat-microservice, attachment-microservice, etc.


Key resources

Project owner(User):  A unique id identifies the owner of the project. The owner is the only one who can by default modify the project. Owner can be changed by admin. Owner(user) can be an additional table in the same db as the project or an external identity provider.

Collaborators list: A list of unique collaborator Id’s. This id for the purposes of this API implementation will be a UserId referring to a user in the same way as project owner. In the future this could also be an id referring to a collaborator object in another db table or a collaborator-microservice. This would allow collaborators to be Users of this API, a link to someones GitHub page, company, or just a string. 

Tags list: A list of unique strings. This is one of the main ways the API is queried in addition to UserId. Often a person querying this API will be interested in projects containing certain keywords and the API will provide an endpoint for querying all tags that exist in the database and then the user can query the projects based on a tag.

Visibility: Owners of projects may want their projects to only be accessible to certain users of the API. The planned options are public, private and protected. This will most likely translate to everyone, authenticated users, owner only. But this may be subject to change as adding USER_ROLE based visibility options is a real possibility. This way project visibility can be for a certain group of users detailed in a user management service. This field would then contain a list of USER_ROLES that are allowed to access it.

Parent: An Id of another project.
Children: A list of children project id’s

Other basic data fields: Name, description, imageUrls[], startDate, EndDate, Status, probably others…


TODO: Add diagram

---

## API uses
<details>
<summary>
:bookmark_tabs:&nbsp;&nbsp;<strong>Content that must be included in the section</strong>
</summary>

<bloquote>
Describe at least one client and one service that could use your Web API. You must explain here what is the functionality provided by the client/service, and how it uses the Web API to implement this functionality. 
</bloquote>

</details>

---

Client

A company subcontracts their employees to other companies. This API could exist as a part of their customer facing sales site. All the employees would document their personal and/or publicly available projects in a portal that would use the create/modify endpoints of this API. 

The sales website would then in turn have an interconnected projects and employee pages.  Customer can look up the types of people they need to hire based on their personal characteristics(Senior developer, PO, Architect) and then click on their profile. Once their profile opens the project portfolio API would be queried and the employees projects would be depicted on their profile under portfolio. The customer would then be able to explore the types of projects that employee has been a part of.

On the other hand if the customer knows they need someone with specific technology knowledge they can look at the projects view and query all projects based on a tag or tags. Once they find a relevant project they can look at the owner/collaborators and then move to their employee page to possibly hire that individual.



Service

A company might want to get warnings and keep logs about the status of their projects. Let’s imagine a house building company that stores each house project in this API. Each house project would then have sub-projects( foundation, walls, roof, electrical, plumbing ). 

A projectStatusWarningService could query our API  based on when a project is expected to be in a certain status(eg. done). If the status is in the expected state, nothing is done, but if not a text message is sent to the project manager about the possible timeline breach.

Additionally our API could emit an event each time the status is changed(A Kafka event for example). A logging service would then listen to these events and create a log entry about the change. This service would then be able to provide a timeline that can be used to track a projects progress. 



## Related work
<details>
<summary>
:bookmark_tabs:&nbsp;&nbsp;<strong>Content that must be included in the section</strong>
</summary>

<bloquote>
Find at least one API that resembles the functionality provided by yours. Explain in detail the functionality provided by the API. Classify the API according to its type (RPC, CRUD REST, pure REST, hypermedia driven ...) justifying your selection. Provide at least one example client that uses this API.

The purpose of this task is to get more familiar with what an API is. This will be helpful in describing your own API. Therefore, it is recommended to do this section after you have decided the topic of your project but before writing your API description.
</bloquote>

</details>

---



:pencil2: *Write your text here*

---


## Resources allocation
|**Task** | **Student**|**Estimated time**|
|:------: |:----------:|:----------------:|
|all|Aleksi Lahti|3hrs| 
|||| 
|||| 
|||| 
|||| 