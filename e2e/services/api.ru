# Starts mechanicai-backend for the browser tests, with Paddle and email pointed
# at fakes.mjs. OpenAI is pointed there by OPENAI_URI_BASE. Run from the
# backend's folder; see playwright.config.ts.
require File.join(Dir.pwd, "config/environment")
require "net/http"

abort "Only for tests" unless Rails.env.test?

FAKES_URL = ENV.fetch("FAKES_URL")

Paddle::Configuration.prepend(Module.new { def url = FAKES_URL })

class FakeInbox
  def initialize(_settings) = nil

  def deliver!(mail)
    Net::HTTP.post(
      URI("#{FAKES_URL}/emails"),
      { to: mail.to.first, subject: mail.subject, text: mail.text_part.decoded }.to_json,
      "Content-Type" => "application/json"
    )
  end
end
ActionMailer::Base.add_delivery_method :fake_inbox, FakeInbox
ActionMailer::Base.delivery_method = :fake_inbox

# The test environment only collects jobs; emails and webhooks need them to run.
ActiveJob::Base.queue_adapter = :async

run Rails.application
