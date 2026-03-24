<template>
  <div class="container">
    <div class="row">
      <div class="text">
        <h1>Hi, I'm Philipp.</h1>
        <p>Human-Computer Interaction, UI/UX Design, Information Visualization, Interaction Design, Technology Supported Learning, Web Development / Design, (Digital) Collaboration</p>
        
        <p class="todo-marker">TODO: Add more details about your background and experience:</p>
        <p class="todo-marker">TODO: Add a compelling story or philosophy about your approach to design and engineering:</p>
        <p>
          Replace the current bio with something more unique: What's your approach? Why do you do this? One compelling paragraph. Remove everything else. Make it unmissable.
        </p>
        <p>
          We have gone from 
        </p>
        <p>
          I design and engineer digital products that transform complex data into intuitive, actionable experiences. My work bridges design thinking and software engineering to solve real problems at the intersection of information visualization, user research, and product development.
        </p>
        <p>
          With a Master's in Human-Centered Computing, I've specialized in interactive systems that enable exploration and informed decision-making. I combine rigorous research methodologies with practical development skills to create interfaces that users genuinely want to use.
        </p>
      </div>
    </div>

    <div class="row">
      <div class="contact-section">
        <h2>Contact</h2>
        <ul>
          <li>
            <i class="bi bi-envelope"></i>
            <a href="mailto:klein.philipp@posteo.at">
              klein.philipp@posteo.at</a>
          </li>
          <li>
            <i class="bi bi-linkedin"></i>
            <a href="https://www.linkedin.com/in/philipp-klein-5a98261b1/" target="_blank">
              philippklein</a>
          </li>
          <li>
            <i class="bi bi-github"></i>
            <a href="https://github.com/phlppkln" target="_blank"> phlppkln</a>
          </li>
        </ul>
      </div>
    </div> 
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.contact-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 2rem auto;
  padding: 0 2rem;

  h2 {
    margin-bottom: 1rem;
  }

  ul {
    display: flex;
    flex-direction: row;
    gap: 2rem;
    list-style: none;

    li {
      display: flex;
      align-items: center;
      gap: 0.5rem;

      i {
        font-size: 1.1rem;
        color: $primary;
      }

      &:hover{
        i {
          color: $secondary;
        }
      }
    }
  }
}

</style>
