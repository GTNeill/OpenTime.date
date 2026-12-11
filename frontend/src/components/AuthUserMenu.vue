<!-- Displays auth user's avatar, which displays a menu when clicked -->
<template>
  <span>
    <v-menu v-if="authUser" v-model="menuOpen" offset-y left>
      <template v-slot:activator="{ attrs, on }">
        <v-btn ref="menuButton" title="Open your account menu" aria-label="Open your account menu" id="user-menu-btn" icon :width="size" :height="size" v-bind="attrs" v-on="on">
          <UserAvatarContent :user="authUser" :size="size" />
        </v-btn>
      </template>
      <v-list class="py-0" :dense="isPhone">
        <v-list-item>
          <v-list-item-title>
            <strong>{{ `${authUser.firstName} ${authUser.lastName}` }}</strong>
          </v-list-item-title>
        </v-list-item>
        <!-- <v-list-item id="add-team-member-btn" @click="addTeamMember">
          <v-list-item-title class="tw-flex tw-items-center tw-gap-1">
            <v-icon class="tw-mr-1" small color="black"
              >mdi-account-plus</v-icon
            >
            Add team member
          </v-list-item-title>
        </v-list-item> -->
        <v-list-item title="Manage your account and connected calendars" id="settings-btn" @click="goToSettings">
          <v-list-item-title class="tw-flex tw-items-center tw-gap-1">
            <v-icon class="tw-mr-1" small color="black">mdi-cog</v-icon>
            Profile
          </v-list-item-title>
        </v-list-item>
        <v-list-item
          id="account-tools-btn"
          :aria-expanded="String(toolsOpen)"
          aria-controls="account-tools-submenu"
          @click.stop="toggleTools"
          @keydown.enter.stop
          @keydown.space.stop.prevent="toggleTools"
        >
          <v-list-item-title class="tw-flex tw-items-center tw-gap-1">
            <v-icon class="tw-mr-1" small>mdi-tools</v-icon>
            Tools
            <v-spacer />
            <v-icon small>{{ toolsOpen ? "mdi-chevron-up" : "mdi-chevron-down" }}</v-icon>
          </v-list-item-title>
        </v-list-item>
        <div id="account-tools-submenu" role="group" aria-labelledby="account-tools-btn">
          <v-list-item
            v-if="toolsOpen"
            class="tw-pl-8"
            @click="importTimeful"
            @keydown.enter.stop
            @keydown.space.stop.prevent="importTimeful"
          >
            <v-list-item-title>Import Timeful Event</v-list-item-title>
          </v-list-item>
        </div>
        <v-divider></v-divider>
        <v-list-item title="Sign out of OpenTime.date" id="sign-out-btn" @click="signOut">
          <v-list-item-title class="red--text tw-flex tw-items-center tw-gap-1">
            <v-icon class="tw-mr-1" small color="red">mdi-logout</v-icon>
            Sign Out
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
    <TeamsNotReadyDialog v-model="showTeamsNotReadyDialog" />
    <TimefulImportDialog v-if="authUser" v-model="showImportDialog" />
  </span>
</template>

<script>
import UserAvatarContent from "@/components/UserAvatarContent"
import { mapState, mapMutations } from "vuex"
import { post, isPhone } from "@/utils"
import TeamsNotReadyDialog from "./TeamsNotReadyDialog.vue"
import TimefulImportDialog from "./TimefulImportDialog.vue"

export default {
  name: "AuthUserMenu",

  components: {
    UserAvatarContent,
    TeamsNotReadyDialog,
    TimefulImportDialog,
  },

  data() {
    return {
      menuOpen: false,
      toolsOpen: false,
      showImportDialog: false,
      showTeamsNotReadyDialog: false,
    }
  },

  computed: {
    ...mapState(["authUser"]),
    isPhone() {
      return isPhone(this.$vuetify)
    },
    size() {
      return this.isPhone ? 32 : 42
    },
  },

  watch: {
    menuOpen(open) {
      if (!open) this.toolsOpen = false
    },
  },

  methods: {
    ...mapMutations(["setAuthUser"]),
    async signOut() {
      await post("/auth/sign-out")
      this.setAuthUser(null)
      this.$posthog?.reset()
      location.reload()
    },
    goToSettings() {
      this.$router.replace({ name: "settings" })
    },
    toggleTools() {
      this.toolsOpen = !this.toolsOpen
    },
    importTimeful() {
      this.menuOpen = false
      this.$refs.menuButton.$el.focus()
      this.showImportDialog = true
      this.$posthog?.capture("import_timeful_event_clicked")
    },
    addTeamMember() {
      this.$posthog?.capture("add_team_member_clicked")
      this.showTeamsNotReadyDialog = true
    },
  },
}
</script>
